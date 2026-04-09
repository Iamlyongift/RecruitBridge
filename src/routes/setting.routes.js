const express = require("express");
const { authMiddleware } = require("../middleware/authMiddleware");
const {

    editAccount,
    updateEmailNotification,
    updateInAppNotification,
    changePassword,
    changeEmail,
} = require("../controllers/settings.conontroller");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Job Seeker Account Settings
 *   description: Account Settings
 */

/**
 * @swagger
 * /api/settings/edit-account/{id}:
 *   put:
 *     summary: Edit user account details
 *     description: Allows a user to edit their account information, including name, email, industry, and bio.
 *     tags: [Job Seeker Account Settings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user to edit.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               industry:
 *                 type: string
 *               bio:
 *                 type: string
 *     responses:
 *       200:
 *         description: Account edited successfully.
 *       401:
 *         description: Unauthorized to edit account.
 */

router.put("/edit-account/:id", authMiddleware, editAccount);


/**
 * @swagger
 * /api/settings/update-email-notification/{id}:
 *   put:
 *     summary: Update email notification settings
 *     description: Allows a user to enable or disable email notifications.
 *     tags: [Job Seeker/ Recruiter Account Settings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user to update.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               emailNotification:
 *                 type: boolean
 *                 description: Enable or disable email notifications.
 *                 example: true
 *     responses:
 *       200:
 *         description: Email Notification settings updated successfully.
 *       400:
 *         description: Notifications should be a boolean value.
 *       401:
 *         description: Unauthorized.
 *       404:
 *         description: User not found.
 */
router.put(
    "/update-email-notification/:id",
    authMiddleware,
    updateEmailNotification
);


/**
 * @swagger
 * /api/settings/update-inapp-notification/{id}:
 *   put:
 *     summary: Update in-app notification settings
 *     description: Allows a user to enable or disable in-app notifications.
 *     tags: [Job Seeker Account Settings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user to update.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               inAppNotification:
 *                 type: boolean
 *                 description: Enable or disable in-app notifications.
 *                 example: true
 *     responses:
 *       200:
 *         description: In-App Notification settings updated successfully.
 *       400:
 *         description: Notifications should be a boolean value.
 *       401:
 *         description: Unauthorized.
 *       404:
 *         description: User not found.
 */

router.put(
    "/update-inapp-notification/:id",
    authMiddleware,
    updateInAppNotification
);


/**
 * @swagger
 * /api/settings/change-password/{id}:
 *   patch:
 *     summary: Change user password
 *     description: Allows a user to update their password.
 *     tags: [Job Seeker Account Settings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user whose password is being updated.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               password:
 *                 type: string
 *                 description: The new password to be set for the user.
 *                 example: "newpassword123"
 *     responses:
 *       200:
 *         description: Password updated successfully.
 *       401:
 *         description: Unauthorized.
 *       404:
 *         description: User not found
 */

router.patch("/change-password/:id", authMiddleware, changePassword);


/**
 * @swagger
 * /api/settings/change-email/{id}:
 *   patch:
 *     summary: Change user email
 *     description: Allows a user to update their email address.
 *     tags: [Job Seeker Account Settings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user whose email is being updated.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 description: The new email address to be set for the user.
 *     responses:
 *       200:
 *         description: Email updated successfully.
 *       401:
 *         description: Unauthorized.
 *       404:
 *         description: User not found.
 */
router.patch("/change-email/:id", authMiddleware, changeEmail);

module.exports = router;