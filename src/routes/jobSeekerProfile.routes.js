
const express = require('express');
const { authMiddleware } = require('../middleware/auth.middleware');
const { updateJobSeekerProfile } = require('../controllers/jobSeekerProfile.controller');


const router = express.Router();

// /**
//  * @swagger
//  * tags:
//  *   name: Job Seeker Profile
//  *   description: Manage Profile
//  */

// /**
//  * @swagger
//  * /api/job-seeker-profile/update/{id}:
//  *   put:
//  *     summary: Update job seeker profile
//  *     description: Allows a job seeker to update their profile information, including personal details, professional summary, resume, and profile photo.
//  *     tags: [Job Seeker Profile]
//  *     parameters:
//  *       - in: path
//  *         name: id
//  *         required: true
//  *         schema:
//  *           type: string
//  *         description: The ID of the job seeker whose profile is being updated.
//  *     security:
//  *       - bearerAuth: []
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         multipart/form-data:
//  *           schema:
//  *             type: object
//  *             properties:
//  *               name:
//  *                 type: string
//  *               title:
//  *                 type: string
//  *               yearsInField:
//  *                 type: string
//  *               email:
//  *                 type: string
//  *                 description: Must be a valid email address.
//  *               firstName:
//  *                 type: string
//  *               lastName:
//  *                 type: string
//  *               careerSummary:
//  *                 type: string
//  *               linkedinUrl:
//  *                 type: string
//  *               phoneNumber:
//  *                 type: string
//  *                 description: Must be a valid phone number.
//  *               address:
//  *                 type: string
//  *               profileSummary:
//  *                 type: object
//  *                 properties:
//  *                   strength:
//  *                     type: string
//  *                   weakness:
//  *                     type: string
//  *               availableForWork:
//  *                 type: boolean
//  *               skills:
//  *                 type: array
//  *                 items:
//  *                   type: string
//  *                 example: ["JavaScript", "Node.js", "MongoDB", "Express.js"]
//  *               portfolio:
//  *                 type: string
//  *               additionalPortfolio:
//  *                 type: string
//  *               experiences:
//  *                 type: array
//  *                 items:
//  *                   type: object
//  *                   properties:
//  *                     id:
//  *                       type: string
//  *                       example: "12345"
//  *                     title:
//  *                       type: string
//  *                       example: "Software Engineer"
//  *                     companyName:
//  *                       type: string
//  *                       example: "TechCorp Inc."
//  *                     location:
//  *                       type: string
//  *                       example: "San Francisco, CA"
//  *                     employmentType:
//  *                       type: string
//  *                       example: "Full-Time"
//  *                     locationType:
//  *                       type: string
//  *                       example: "On-site"
//  *                     startDate:
//  *                       type: string
//  *                       example: "2020-06-01"
//  *                     endDate:
//  *                       type: string
//  *                       example: "2022-06-01"
//  *                     achievements:
//  *                       type: string
//  *                       example: "Led a team to improve website performance by 25%."
//  *                     isCurrentRole:
//  *                       type: boolean
//  *                       example: true
//  *               certifications:
//  *                 type: array
//  *                 items:
//  *                   type: object
//  *                   properties:
//  *                     id:
//  *                       type: string
//  *                       example: "98765"
//  *                     certificateName:
//  *                       type: string
//  *                       example: "Certified Backend Developer"
//  *                     certificateIssuer:
//  *                       type: string
//  *                       example: "Coursera"
//  *                     issueDate:
//  *                       type: string
//  *                       example: "2022-05-01"
//  *                     expirationDate:
//  *                       type: string
//  *                       example: "2025-05-01"
//  *                     credentialId:
//  *                       type: string
//  *                       example: "1234567890"
//  *                     credentialUrl:
//  *                       type: string
//  *                       example: "https://www.coursera.org/verify/1234567890"
//  *               education:
//  *                 type: array
//  *                 items:
//  *                   type: object
//  *                   properties:
//  *                     id:
//  *                       type: string
//  *                       example: "12345"
//  *                     institution:
//  *                       type: string
//  *                       example: "University of Tech"
//  *                     field:
//  *                       type: string
//  *                       example: "Computer Science"
//  *                     startDate:
//  *                       type: string
//  *                       example: "2018-09-01"
//  *                     endDate:
//  *                       type: string
//  *                       example: "2022-06-01"
//  *                     qualification:
//  *                       type: string
//  *                       example: "B.Sc. in Computer Science"
//  *                     grade:
//  *                       type: string
//  *                       example: "A"
//  *                     activitiesAndSocieties:
//  *                       type: array
//  *                       items:
//  *                         type: string
//  *                       example: ["Coding Club", "Basketball Team"]
//  *                     description:
//  *                       type: string
//  *                       example: "Focus on software development and data structures."
//  *               jobSettings:
//  *                 type: object
//  *                 properties:
//  *                   desiredJobLocationCountry:
//  *                     type: string
//  *                     example: "USA"
//  *                   desiredJobLocationState:
//  *                     type: string
//  *                     example: "San Francisco"
//  *                   preferredSalaryRange:
//  *                     type: string
//  *                     example: "40K-60K"
//  *                   jobType:
//  *                     type: string
//  *                     example: "Full-Time"
//  *                   workArrangement:
//  *                     type: string
//  *                     example: "Remote"
//  *                   availability:
//  *                     type: string
//  *                     example: "1 week"
//  *                   language:
//  *                     type: string
//  *                     example: "English"
//  *                   languageProficiencyLevel:
//  *                     type: string
//  *                     example: "Fluent"
//  *               references:
//  *                 type: array
//  *                 items:
//  *                   type: string
//  *                   example: "John Doe, Senior Manager at TechCorp"
//  *               resume:
//  *                 type: string
//  *                 format: binary
//  *                 description: Upload resume file
//  *               profilePhoto:
//  *                 type: string
//  *                 format: binary
//  *                 description: Upload profile photo
//  *               educationMediaUrls:
//  *                 type: array
//  *                 items:
//  *                   type: string
//  *                   format: binary
//  *                   description: "Upload education media files"
//  *               certificationMediaUrls:
//  *                 type: array
//  *                 items:
//  *                   type: string
//  *                   format: binary
//  *                   description: "Upload certification media files"
//  *     responses:
//  *       200:
//  *         description: Profile updated successfully.
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 message:
//  *                   type: string
//  *                   example: "Profile updated successfully!"
//  *                 updatedProfile:
//  *                   type: object
//  *                   description: "The updated profile data."
//  *       403:
//  *         description: Unauthorized to update profile.
//  *       404:
//  *         description: Profile not found.
//  */

// router.put(
//   '/update/:id',
//   authMiddleware,
//   updateJobSeekerProfile
// );

// module.exports = router;


/**
 * @swagger
 * tags:
 *   name: Job Seeker Profile
 *   description: Manage Profile
 */

/**
 * @swagger
 * /api/job-seeker-profile/update/{id}:
 *   put:
 *     summary: Update job seeker profile
 *     description: Allows a job seeker to update their profile information, including personal details, professional summary, resume, and profile photo.
 *     tags: [Job Seeker Profile]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the job seeker whose profile is being updated.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               jobTitle:
 *                 type: string
 *               email:
 *                 type: string
 *                 description: Must be a valid email address.
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               careerSummary:
 *                 type: string
 *               linkedinUrl:
 *                 type: string
 *               phoneNumber:
 *                 type: string
 *                 description: Must be a valid phone number.
 *               address:
 *                 type: string
 *               profileSummary_strength:
 *                 type: string
 *               profileSummary_weakness:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: ['interested', 'shortlisted', 'rejected', 'accepted']
 *                 description: Status of the job seeker's application. Must be one of the predefined options.
 *               availableForWork:
 *                 type: boolean
 *               skills:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["JavaScript", "Node.js", "MongoDB", "Express.js"]
 *               portfolio:
 *                 type: string
 *               additionalPortfolio:
 *                 type: string
 *               experiences:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     title:
 *                       type: string
 *                     companyName:
 *                       type: string
 *                     location:
 *                       type: string
 *                     employmentType:
 *                       type: string
 *                     locationType:
 *                       type: string
 *                     startDate:
 *                       type: string
 *                     endDate:
 *                       type: string
 *                     achievements:
 *                       type: string
 *                     isCurrentRole:
 *                       type: boolean
 *               certifications:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     certificateName:
 *                       type: string
 *                     certificateIssuer:
 *                       type: string
 *                     issueDate:
 *                       type: string
 *                     expirationDate:
 *                       type: string
 *                     credentialId:
 *                       type: string
 *                     credentialUrl:
 *                       type: string
 *               education:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     institution:
 *                       type: string
 *                     field:
 *                       type: string
 *                     startDate:
 *                       type: string
 *                     endDate:
 *                       type: string
 *                     qualification:
 *                       type: string
 *                     grade:
 *                       type: string
 *                     activitiesAndSocieties:
 *                       type: array
 *                       items:
 *                         type: string
 *                     description:
 *                       type: string
 *               jobSettings:
 *                 type: object
 *                 properties:
 *                   desiredJobLocationCountry:
 *                     type: string
 *                   desiredJobLocationState:
 *                     type: string
 *                   preferredSalaryRange:
 *                     type: array
 *                     items:
 *                        type: integer
 *                   jobType:
 *                     type: string
 *                   workArrangement:
 *                     type: string
 *                   availability:
 *                     type: string
 *                   language:
 *                     type: string
 *                   languageProficiencyLevel:
 *                     type: string
 *               references:
 *                 type: array
 *                 items:
 *                   type: string
 *               resume:
 *                 type: string
 *                 format: binary
 *                 description: Upload resume file
 *               profilePhoto:
 *                 type: string
 *                 format: binary
 *                 description: Upload profile photo
 *               educationMediaUrl-1:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                   description: "Upload education media files"
 *               certificationMediaUrl-1:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                   description: "Upload certification media files"
 *     responses:
 *       200:
 *         description: Profile updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Profile updated successfully!"
 *                 updatedProfile:
 *                   type: object
 *                   description: "The updated profile data."
 *       403:
 *         description: Unauthorized to update profile.
 *       404:
 *         description: Profile not found.
 */

router.put(
  '/update/:id',
  authMiddleware,
  updateJobSeekerProfile
);

module.exports = router;

