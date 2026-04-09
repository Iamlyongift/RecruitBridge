const User = require("../models/user.model");
const OTP = require("../models/otp.model");
const bcrypt = require("bcrypt");
const authService = require("../services/auth.services");
const {
  generateToken,
  generateRefreshToken,
} = require("../utils/functions/generateToken");

const {
  signupSchema,
  loginSchema,
  otpRequestSchema,
  otpVerifySchema,
  refreshTokenSchema,
} = require("../Validator/authValidator");
// In your auth controller
const passport = require("passport");

/**
 * Initiate Google OAuth authentication
 * @route GET /api/auth/google
 */
/**
 * Generates a secure 6-digit one-time password
 * @returns {string} 6-digit OTP code
 */
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * User registration
 * @route POST /api/auth/signup
 */

exports.signup = async (req, res) => {
  // Validate request data
  const { error } = signupSchema.validate(req.body, { abortEarly: false });
  if (error) {
    console.log("Validation Errors:", error.details);
    console.log("Request Body:", req.body);

    return res.status(400).json({
      message: "Validation failed",
      errors: error.details.map((err) => err.message),
    });
  }

  const { name, firstName, lastName, email, password, phoneNumber, role } =
    req.body;

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser && existingUser.isVerified) {
      return res.status(400).json({ message: "User already exists" });
    } else if (existingUser) {
      return res.status(409).json({
        message:
          "Account exists but not verified. Please complete verification.",
      });
    }

    // Create the new user with the variables we already destructured above
    const newUser = await User.create({
      name,
      firstName,
      lastName,
      email,
      password,
      phoneNumber,
      isVerified: false,
      role,
    });

    // Send OTP automatically upon signup
    try {
      await authService.requestOtp(email, newUser._id);

      res.status(201).json({
        message:
          "Account created. Please check your email for verification OTP.",
        token: generateToken(newUser._id),
        userId: newUser._id,
      });
    } catch (otpError) {
      // If OTP sending fails, still create the account but notify the user
      console.error(`Failed to send OTP: ${otpError.message}`);
      res.status(201).json({
        message:
          "Account created but verification email could not be sent. Please use 'Resend OTP' option.",
        token: generateToken(newUser._id),
        userId: newUser._id,
      });
    }
  } catch (error) {
    console.error(`Signup error: ${error.message}`);
    res.status(500).json({ message: "Registration failed. Please try again." });
  }
};

/**
 * Send OTP for account verification
 * @route POST /api/auth/send-otp/:userId
 */
exports.sendOtp = async (req, res) => {
  // Validate request data
  const { error } = otpRequestSchema.validate(
    {
      ...req.body,
      userId: req.params.userId,
    },
    { abortEarly: false }
  );

  if (error) {
    return res.status(400).json({
      message: "Validation failed",
      errors: error.details.map((err) => err.message),
    });
  }

  try {
    await authService.requestOtp(req.body.email, req.params.userId);
    res.status(200).json({ message: "Verification code sent to your email" });
  } catch (error) {
    console.error(`Send OTP error: ${error.message}`);
    res
      .status(400)
      .json({ message: "Failed to send verification code. Please try again." });
  }
};

/**
 * Verify OTP and activate account
 * @route POST /api/auth/verify-otp
 */
exports.verifyOtp = async (req, res) => {
  console.log("Request body:", req.body);

  // Validate request data
  const { error } = otpVerifySchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      message: "Validation failed",
      errors: error.details.map((err) => err.message),
    });
  }

  try {
    await authService.verifyOtp(req.body);
    res.status(200).json({
      message: "Account verified successfully",
      verified: true,
    });
  } catch (error) {
    console.error(`Verify OTP error: ${error.message}`);
    res.status(400).json({
      message: "Verification failed. Please check the code and try again.",
      verified: false,
    });
  }
};

/**
 * User login
 * @route POST /api/auth/login
 */
exports.login = async (req, res) => {
  try {
    console.log("Login Request Body:", req.body);

    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      console.error("User not found:", email);
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.error("Invalid password for:", email);
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.isVerified) {
      console.error("User not verified:", email);
      return res
        .status(401)
        .json({ message: "Please verify your email before logging in." });
    }

    const token = generateToken(user._id);
    console.log("Generated Token:", token);

    // Add the user role to the response
    res.json({
      message: "Login successful",
      token,
      userId: user._id, // Include user ID explicitly
      userRole: user.role, // Include the user role from the database
      firstName: user.firstName,
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
/**
 * Get user profile
 * @route GET /api/auth/profile
 */
exports.profile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password -__v");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user });
  } catch (error) {
    console.error(`Profile fetch error: ${error.message}`);
    res.status(500).json({ message: "Failed to retrieve profile" });
  }
};

/**
 * Initiate Google OAuth authentication
 * @route GET /api/auth/google
 */

/**
 * Handle Google OAuth callback
 * @route GET /api/auth/google/callback
 */
exports.googleSignIn = (req, res) => {
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })(req, res);
};

exports.googleRedirect = (req, res, next) => {
  passport.authenticate("google", { session: false }, (err, user, info) => {
    if (err) {
      console.error("Google authentication error:", err);
      return res.redirect(
        `${process.env.FRONTEND_URL}/login?error=authentication_failed`
      );
    }

    if (!user) {
      return res.redirect(`${process.env.FRONTEND_URL}/login?error=no_user`);
    }

    // Generate JWT tokens
    const token = generateToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    // Redirect to frontend dashboard with tokens in the URL
    // Note: This method passes tokens via URL parameters (less secure, but simple)
    return res.redirect(
      `${process.env.FRONTEND_URL}/dashboard?token=${token}&refreshToken=${refreshToken}`
    );
  })(req, res, next);
};
/**
 * Initiate LinkedIn OAuth authentication
 * @route GET /api/auth/linkedin
 */

exports.linkedInSignIn = (req, res, next) => {
  const { role } = req.query;
  passport.authenticate("linkedin", {
    scope: ["openid", "profile", "email"],
    state: JSON.stringify({ role: recruiter || "talent" }),
  })(req, res, next);
};

/**
 * Handle LinkedIn OAuth callback
 * @route GET /api/auth/linkedin/callback
 */
exports.linkedinRedirect = async (req, res) => {
  passport.authenticate(
    "linkedin",
    { session: false },
    async (err, user, info) => {
      if (err) {
        console.error(`LinkedIn authentication error: ${err.message}`);
        return res.redirect(
          `${process.env.FRONTEND_URL}/login?error=authentication_failed`
        );
      }

      if (!user) {
        return res.redirect(`${process.env.FRONTEND_URL}/login?error=no_user`);
      }

      try {
        // Generate tokens
        const token = authService.generateJWT(user);
        const refreshToken = authService.generateRefreshToken(user);

        // Redirect to frontend with tokens
        res.redirect(
          `${process.env.FRONTEND_URL}/login?token=${token}&refreshToken=${refreshToken}`
        );
      } catch (error) {
        console.error(`LinkedIn redirect error: ${error.message}`);
        res.redirect(
          `${process.env.FRONTEND_URL}/login?error=token_generation_failed`
        );
      }
    }
  )(req, res);
};

/**
 * Refresh authentication token
 * @route POST /api/auth/refresh-token
 */
exports.refreshToken = async (req, res) => {
  // Validate request data
  const { error } = refreshTokenSchema.validate(req.body, {
    abortEarly: false,
  });
  if (error) {
    return res.status(400).json({
      message: "Validation failed",
      errors: error.details.map((err) => err.message),
    });
  }

  try {
    const { refreshToken } = req.body;

    const { token, newRefreshToken } = await authService.refreshToken(
      refreshToken
    );

    res.status(200).json({
      token,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    console.error(`Token refresh error: ${error.message}`);
    res.status(401).json({ message: "Invalid or expired refresh token" });
  }
};

/**
 * Logout user (invalidate tokens)
 * @route POST /api/auth/logout
 */
exports.logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (refreshToken) {
      // Invalidate the refresh token if a token service exists
      await authService.invalidateToken(refreshToken);
    }

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.error(`Logout error: ${error.message}`);
    res.status(500).json({ message: "Logout failed. Please try again." });
  }
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate a reset token (valid for a limited time)
    const resetToken = generateToken(user._id, "1h"); // 1-hour expiry

    // Send reset link via email
    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    await authService.sendResetPasswordEmail(email, resetLink);

    res.status(200).json({
      message: "Password reset link sent to your email",
    });
  } catch (error) {
    console.error(`Forgot password error: ${error.message}`);
    res.status(500).json({ message: "Failed to process request" });
  }
};

// Reset password
exports.resetPassword = async (req, res) => {
  const { email, token, newPassword } = req.body;

  if (!email || !token || !newPassword) {
    return res
      .status(400)
      .json({ message: "Email, token, and new password are required" });
  }

  try {
    const result = await authService.resetPassword(email, token, newPassword);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  signup: exports.signup,
  sendOtp: exports.sendOtp,
  verifyOtp: exports.verifyOtp,
  login: exports.login,
  profile: exports.profile,
  googleSignIn: exports.googleSignIn,
  googleRedirect: exports.googleRedirect,
  linkedInSignIn: exports.linkedInSignIn,
  linkedinRedirect: exports.linkedinRedirect,
  refreshToken: exports.refreshToken,
  logout: exports.logout,
  forgotPassword: exports.forgotPassword,
  resetPassword: exports.resetPassword, // Add this line
};
