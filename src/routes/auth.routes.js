const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const passport = require("passport"); // Add this line

/**
 * @swagger
 * /api/auth/signup:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     description: Creates a new user account
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 */
router.post("/signup", authController.signup);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Authentication]
 *     description: Authenticates a user and returns a JWT token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User logged in successfully
 */
router.post("/login", authController.login);

/**
 * @swagger
 * /api/auth/send-otp/{userId}:
 *   post:
 *     summary: Send OTP to user
 *     tags: [Authentication]
 *     description: Sends a One-Time Password (OTP) to the user's email for verification
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user
 *     responses:
 *       200:
 *         description: OTP sent successfully
 */
router.post("/send-otp/:userId", authController.sendOtp);

/**
 * @swagger
 * /api/auth/verify-otp:
 *   post:
 *     summary: Verify OTP and activate account
 *     tags: [Authentication]
 *     description: Verifies the OTP sent to user's email and activates their account
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *               otp:
 *                 type: string
 *     responses:
 *       200:
 *         description: OTP verified, account activated
 *       400:
 *         description: Invalid OTP
 */
router.post("/verify-otp", authController.verifyOtp);

/**
 * @swagger
 * /api/auth/profile:
 *   get:
 *     summary: Get user profile
 *     tags: [Authentication]
 *     description: Retrieves the profile details of the authenticated user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 */
router.get("/profile", authController.profile);

/**
 * @swagger
 * /api/auth/refresh-token:
 *   post:
 *     summary: Refresh authentication token
 *     tags: [Authentication]
 *     description: Refreshes a user's authentication token
 *     responses:
 *       200:
 *         description: Token refreshed successfully
 */
router.post("/refresh-token", authController.refreshToken);

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Logout user
 *     tags: [Authentication]
 *     description: Logs out the authenticated user
 *     responses:
 *       200:
 *         description: User logged out successfully
 */
router.post("/logout", authController.logout);

/**
 * @swagger
 * /api/auth/forgot-password:
 *   post:
 *     summary: Request password reset
 *     tags: [Authentication]
 *     description: Sends a password reset link to the user's email
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Password reset email sent
 */
router.post("/forgot-password", authController.forgotPassword);

/**
 * @swagger
 * /api/auth/reset-password:
 *   post:
 *     summary: Reset user password
 *     tags: [Authentication]
 *     description: Allows a user to reset their password using a valid reset token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *               newPassword:
 *                 type: string
 *     responses:
 *       200:
 *         description: Password reset successfully
 */
router.post("/reset-password", authController.resetPassword);

/**
 * @swagger
 * /api/auth/google:
 *   get:
 *     summary: Authenticate with Google
 *     tags: [OAuth]
 *     description: Redirects user to Google authentication page
 *     responses:
 *       302:
 *         description: Redirect to Google OAuth page
 */

router.get("/google", authController.googleSignIn);

/**
 * @swagger
 * /api/auth/google/callback:
 *   get:
 *     summary: Google OAuth callback
 *     tags: [OAuth]
 *     description: Handles authentication response from Google
 *     responses:
 *       302:
 *         description: Redirect to application with authentication result
 */

router.get("/google/callback", authController.googleRedirect);
/**
 * @swagger
 * /api/auth/linkedin:
 *   get:
 *     summary: Authenticate with LinkedIn
 *     tags: [OAuth]
 *     description: Redirects user to LinkedIn authentication page
 *     responses:
 *       302:
 *         description: Redirect to LinkedIn OAuth page
 */
router.get("/linkedin", passport.authenticate("linkedin"));
/**
 * @swagger
 * /api/auth/linkedin/callback:
 *   get:
 *     summary: LinkedIn OAuth callback
 *     tags: [OAuth]
 *     description: Handles authentication response from LinkedIn
 *     responses:
 *       302:
 *         description: Redirect to application with authentication result
 */
router.get(
  "/linkedin/callback",
  passport.authenticate("linkedin", { failureRedirect: "/" }),
  authController.linkedinRedirect
);

module.exports = router;
