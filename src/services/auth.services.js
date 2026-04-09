require("dotenv").config();
const User = require("../models/user.model"); 
const otpService = require("../services/opt.service");
const crypto = require("crypto");
const { sendEmail } = require("../services/email.service");
const {
  emailVerification,
  passwordResetEmail,
} = require("../utils/functions/emailTemplate");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const LinkedInStrategy = require("passport-linkedin-oauth2").Strategy;
const {
  generateToken,
  generateRefreshToken,
} = require("../utils/functions/generateToken");

// Register User
exports.registerUser = async ({ name, email, password, phoneNumber, role }) => {
  let user = await User.findOne({ email });

  if (user && user.isVerified) {
    return { status: 400, message: "User already exists" };
  } else if (user) {
    return {
      status: 409,
      message: "User found, please get OTP to verify your account.",
    };
  }

  user = new User({ name, email, password, phoneNumber, role });
  await user.save();
  return user;
};

// User login
exports.loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return { status: 401, message: "Invalid email or password" };
  }

  if (!user.isVerified) {
    return { status: 403, message: "Account not verified", userId: user._id };
  }

  return { status: 200, user };
};

// Request OTP
exports.requestOtp = async (email) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");
  if (user.isVerified) throw new Error("User already verified");

  const otp = await otpService.generateOtp(email, user._id);
  console.log({ otp });

  await sendEmail(user.email, "Your OTP Code", emailVerification(otp));

  return otp;
};

// Forgot Password
exports.forgotPassword = async (email) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("User not found");
  }

  const resetToken = user.createResetPasswordToken();
  await user.save();

  const resetUrl = `${process.env.RESET_PASSWORD_URL}?token=${resetToken}`;

  await sendEmail(
    email,
    "Password Reset Request",
    passwordResetEmail(resetUrl)
  );

  return { message: "Password reset email sent" };
};

// Verify OTP
exports.verifyOtp = async (reqBody) => {
  console.log("Request Body:", reqBody);

  const { email, otp } = reqBody;
  if (!email || !otp) throw new Error("Email and OTP are required!");

  const isOtpValid = await otpService.verifyOtp({ email, otp });
  if (!isOtpValid) throw new Error("Invalid or expired OTP");

  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  user.isVerified = true;
  await user.save();

  return {
    message: "OTP verified successfully, your account is now verified.",
  };
};

// Reset Password
exports.resetPassword = async (email, token, newPassword) => {
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    email: email,
    passwordResetToken: hashedToken,
  });

  if (!user) {
    throw new Error("Invalid email or token");
  }

  if (Date.now() > user.passwordResetTokenExpires) {
    user.passwordResetToken = undefined;
    user.passwordResetTokenExpires = undefined;
    await user.save();
    throw new Error("Token has expired");
  }

  user.password = newPassword;
  user.passwordResetToken = undefined;
  user.passwordResetTokenExpires = undefined;
  await user.save();

  return { message: "Password reset successful" };
};

//google strategy
// In auth.service.js
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:5000/api/auth/google/callback",
      passReqToCallback: true,
    },
    async (req, accessToken, refreshToken, profile, done) => {
      try {
        console.log("Google Profile:", profile);

        // Extract role from the state if passed
        const state = req.query.state ? JSON.parse(req.query.state) : {};
        const role = state.role || "talent"; // Default to talent if no role specified

        let user = await User.findOne({ email: profile.emails[0].value });

        if (!user) {
          // Create a new user with data from Google profile
          user = new User({
            googleId: profile.id,
            name: profile.displayName,
            email: profile.emails[0].value,
            role: role, // Use the role from the state
            isVerified: true, // Google-authenticated users are verified by default
            password: crypto.randomBytes(16).toString("hex"), // Random password for security
            phoneNumber: "", // Empty phone number
          });
          await user.save();
        } else if (!user.googleId) {
          // Link Google account to existing user
          user.googleId = profile.id;
          user.isVerified = true; // Ensure the user is verified
          user.role = role; // Update role if needed
          await user.save();
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);
// Serialize and deserialize user
passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

//linkedln strategy
// const LinkedInStrategy = require("passport-linkedin-oauth2").Strategy;
passport.use(
  new LinkedInStrategy(
    {
      clientID: process.env.LINKEDIN_CLIENT_ID,
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
      callbackURL: "http://localhost:5000/auth/linkedin/callback",
      scope: ["openid", "profile", "email"],
      state: true,
    },
    async (req, accessToken, refreshToken, profile, done) => {
      try {
        console.log("LinkedIn Profile:", profile);

        // Extract role from the state if passed
        const state = req.query.state ? JSON.parse(req.query.state) : {};
        const role = state.role || "talent"; // Default to talent if no role specified

        let user = await User.findOne({ email: profile.emails[0].value });

        if (!user) {
          // Create a new user with data from LinkedIn profile
          user = new User({
            linkedInId: profile.id,
            name: `${profile.name.givenName} ${profile.name.familyName}`,
            email: profile.emails[0].value,
            role: role,
            isVerified: true,
            password: crypto.randomBytes(16).toString("hex"),
            phoneNumber: "",
          });
          await user.save();
        } else if (!user.linkedInId) {
          // Link LinkedIn account to existing user
          user.linkedInId = profile.id;
          user.isVerified = true;
          user.role = role;
          await user.save();
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);
