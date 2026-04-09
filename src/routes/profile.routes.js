const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profile.controller");
const {
  validateProfile,
} = require("../middleware/validation/addProfile.middleware");

/**
 * @swagger
 * tags:
 *   - name: Profiles
 *     description: Profile management
 */

/**
 * @swagger
 * /api/profile:
 *   post:
 *     summary: Add a new user profile
 *     description: Create a new user profile with all the required and optional fields.
 *     tags: [Profiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               phoneNumber:
 *                 type: string
 *                 example: "+1234567890"
 *               email:
 *                 type: string
 *                 example: john.doe@example.com
 *               password:
 *                 type: string
 *                 example: "securePassword123"
 *               role:
 *                 type: string
 *                 enum: [admin, talent, recruiter]
 *                 example: talent
 *               status:
 *                 type: string
 *                 enum: [interested, shortlisted, rejected, accepted]
 *                 example: interested
 *               profilePhoto:
 *                 type: string
 *                 example: "https://example.com/profile.jpg"
 *               resume:
 *                 type: string
 *                 example: "https://example.com/resume.pdf"
 *               jobTitle:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["Software Engineer", "Full Stack Developer"]
 *               careerSummary:
 *                 type: string
 *                 example: "Experienced software engineer with 5+ years of experience."
 *               firstName:
 *                 type: string
 *                 example: John
 *               lastName:
 *                 type: string
 *                 example: Doe
 *               linkedinUrl:
 *                 type: string
 *                 example: "https://linkedin.com/in/johndoe"
 *               address:
 *                 type: string
 *                 example: "123 Main St, City, Country"
 *               profileSummary:
 *                 type: object
 *                 properties:
 *                   strength:
 *                     type: string
 *                     example: "Strong problem-solving skills."
 *                   weakness:
 *                     type: string
 *                     example: "Public speaking."
 *               education:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     school:
 *                       type: string
 *                       example: "University of Example"
 *                     degree:
 *                       type: string
 *                       example: "Bachelor of Science"
 *                     fieldOfStudy:
 *                       type: string
 *                       example: "Computer Science"
 *                     startDate:
 *                       type: string
 *                       format: date
 *                       example: "2015-09-01"
 *                     endDate:
 *                       type: string
 *                       format: date
 *                       example: "2019-06-30"
 *                     grade:
 *                       type: string
 *                       example: "A"
 *                     activitiesAndSocieties:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example: ["Chess Club", "Debate Team"]
 *                     description:
 *                       type: string
 *                       example: "Focused on software development and algorithms."
 *               industry:
 *                 type: string
 *                 enum: [Technology, Finance, Healthcare, Education, Manufacturing]
 *                 example: Technology
 *               availableForWork:
 *                 type: boolean
 *                 example: true
 *               skills:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["JavaScript", "React", "Node.js"]
 *               portfolioLink:
 *                 type: string
 *                 example: "https://example.com/portfolio"
 *               additionalPortfolioLink:
 *                 type: string
 *                 example: "https://example.com/additional-portfolio"
 *               experience:
 *                 type: object
 *                 properties:
 *                   label:
 *                     type: string
 *                     example: "5+ years"
 *                   value:
 *                     type: string
 *                     example: "Senior"
 *               experiences:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     title:
 *                       type: string
 *                       example: "Software Engineer"
 *                     employmentType:
 *                       type: string
 *                       example: "Full-Time"
 *                     companyName:
 *                       type: string
 *                       example: "Tech Corp"
 *                     country:
 *                       type: string
 *                       example: "USA"
 *                     state:
 *                       type: string
 *                       example: "California"
 *                     locationType:
 *                       type: string
 *                       example: "Remote"
 *                     isCurrentRole:
 *                       type: boolean
 *                       example: true
 *                     startDate:
 *                       type: string
 *                       format: date
 *                       example: "2019-07-01"
 *                     endDate:
 *                       type: string
 *                       format: date
 *                       example: "2023-09-30"
 *                     achievement:
 *                       type: string
 *                       example: "Led a team of 5 developers to deliver a major project."
 *               certifications:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: "AWS Certified Developer"
 *                     issuingOrganization:
 *                       type: string
 *                       example: "Amazon Web Services"
 *                     issueDate:
 *                       type: string
 *                       format: date
 *                       example: "2022-05-15"
 *                     expirationDate:
 *                       type: string
 *                       format: date
 *                       example: "2025-05-15"
 *                     credentialId:
 *                       type: string
 *                       example: "123456789"
 *                     credentialUrl:
 *                       type: string
 *                       example: "https://example.com/certificate.pdf"
 *               certificationMediaUrls:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "cert123"
 *                     url:
 *                       type: string
 *                       example: "https://example.com/certificate.pdf"
 *               educationMediaUrls:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "edu123"
 *                     url:
 *                       type: string
 *                       example: "https://example.com/degree.pdf"
 *                     originalName:
 *                       type: string
 *                       example: "degree_certificate.pdf"
 *               jobSettings:
 *                 type: object
 *                 properties:
 *                   desiredJobLocationCountry:
 *                     type: array
 *                     items:
 *                       type: string
 *                     example: ["USA", "Canada"]
 *                   desiredJobLocationState:
 *                     type: array
 *                     items:
 *                       type: string
 *                     example: ["California", "Texas"]
 *                   preferredSalaryRange:
 *                     type: array
 *                     items:
 *                       type: number
 *                     example: [60000, 90000]
 *                   jobType:
 *                     type: array
 *                     items:
 *                       type: string
 *                       enum: [Full-Time, Part-Time, Contract, Temporary]
 *                     example: ["Full-Time", "Part-Time"]
 *                   workArrangements:
 *                     type: array
 *                     items:
 *                       type: string
 *                       enum: [On-Site, Remote, Hybrid]
 *                     example: ["Remote", "Hybrid"]
 *                   availability:
 *                     type: string
 *                     enum: [1 week, 2 weeks, 3 weeks, 1 month, 2 months, 3 months]
 *                     example: "1 month"
 *                   languages:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "lang123"
 *                       url:
 *                         type: string
 *                         example: "https://example.com/language-certificate.pdf"
 *               reference:
 *                 type: string
 *                 example: "Reference details"
 *               bio:
 *                 type: string
 *                 example: "A passionate software engineer."
 *               comment:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     reason:
 *                       type: string
 *                       example: "Profile updated"
 *                     timestamp:
 *                       type: string
 *                       format: date-time
 *                       example: "2023-10-01T12:00:00Z"
 *               emailNotification:
 *                 type: boolean
 *                 example: true
 *               inAppNotification:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: User profile created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: "64f1b2c3e4b0a1b2c3d4e5f6"
 *                 name:
 *                   type: string
 *                   example: "John Doe"
 *                 email:
 *                   type: string
 *                   example: "john.doe@example.com"
 *                 role:
 *                   type: string
 *                   example: "talent"
 *                 status:
 *                   type: string
 *                   example: "interested"
 *       500:
 *         description: Server error.
 */

router.post("/", validateProfile, profileController.addProfile);

/**
 * @swagger
 * /api/profile:
 *   get:
 *     summary: Get all profiles
 *     tags: [Profiles]
 *     responses:
 *       200:
 *         description: Successfully retrieved all profiles.
 *       500:
 *         description: Server error.
 */
router.get("/", profileController.getAllProfiles);

/**
 * @swagger
 * /api/profile/search:
 *   get:
 *     summary: Search for users with query parameters
 *     description: Fetch users based on the provided search criteria, including both top-level and nested fields.
 *     tags: [Profiles]
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         description: The page number for pagination (default is 1).
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         required: false
 *         description: The number of users to return per page (default is 10).
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: isexact
 *         required: false
 *         description: If true, perform exact matches instead of regex searches (default is false).
 *         schema:
 *           type: boolean
 *           default: false
 *       - in: query
 *         name: searchTerm
 *         required: false
 *         description: Search term to match users on multiple fields.
 *         schema:
 *           type: string
 *       - in: query
 *         name: jobTitle
 *         required: false
 *         description: The job title of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: name
 *         required: false
 *         description: The name of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: phoneNumber
 *         required: false
 *         description: The phone number of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: email
 *         required: false
 *         description: The email of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: role
 *         required: false
 *         description: The role of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         required: false
 *         description: The status of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: address
 *         required: false
 *         description: The address of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: profileSummary.strength
 *         required: false
 *         description: The strength in the user's profile summary (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: profileSummary.weakness
 *         required: false
 *         description: The weakness in the user's profile summary (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: industry
 *         required: false
 *         description: The industry of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: availableForWork
 *         required: false
 *         description: Filter users who are available for work (boolean).
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: skills
 *         required: false
 *         description: A list of skills to filter users.
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *       - in: query
 *         name: portfolioLink
 *         required: false
 *         description: The portfolio link of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: experience.label
 *         required: false
 *         description: The experience label of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: experience.value
 *         required: false
 *         description: The experience value of the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: jobSettings.desiredJobLocationCountry
 *         required: false
 *         description: The desired job location country (array).
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *       - in: query
 *         name: jobSettings.desiredJobLocationState
 *         required: false
 *         description: The desired job location state (array).
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *       - in: query
 *         name: jobSettings.preferredSalaryRange
 *         required: false
 *         description: The preferred salary range (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: jobSettings.jobType
 *         required: false
 *         description: The job type (array).
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *       - in: query
 *         name: jobSettings.workArrangements
 *         required: false
 *         description: The work arrangement types (array).
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *       - in: query
 *         name: jobSettings.availability
 *         required: false
 *         description: The availability status for the user (exact match or regex).
 *         schema:
 *           type: string
 *       - in: query
 *         name: languages
 *         required: false
 *         description: The languages spoken by the user (exact match or regex).
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A list of users matching the search criteria.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 users:
 *                   type: array
 *                   items:
 *                 count:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *       400:
 *         description: Invalid search parameters.
 *       500:
 *         description: Internal server error.
 */
router.get("/search", profileController.searchUsers);

/**
 * @swagger
 * /api/profile/{id}:
 *   get:
 *     summary: Get profile by ID
 *     tags: [Profiles]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Profile ID
 *     responses:
 *       200:
 *         description: Successfully retrieved profile.
 *       404:
 *         description: Profile not found.
 *       500:
 *         description: Server error.
 */
router.get("/:id", profileController.getProfileById);

/**
 * @swagger
 * /api/profile/{id}:
 *   put:
 *     summary: Update profile
 *     tags: [Profiles]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Profile ID
 *     responses:
 *       200:
 *         description: Successfully updated profile.
 *       404:
 *         description: Profile not found.
 *       500:
 *         description: Server error.
 */
router.put("/update/:id", profileController.updateProfile);

/**
 * @swagger
 * /api/profile/{id}:
 *   delete:
 *     summary: Delete profile
 *     tags: [Profiles]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Profile ID
 *     responses:
 *       200:
 *         description: Successfully deleted profile.
 *       404:
 *         description: Profile not found.
 *       500:
 *         description: Server error.
 */
router.delete("/:id", profileController.deleteProfile);

/**
 * @swagger
 * /api/profile/{id}/completion:
 *   get:
 *     summary: Get profile completion percentage
 *     tags: [Profiles]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Profile ID
 *     responses:
 *       200:
 *         description: Successfully calculated profile completion percentage.
 *       404:
 *         description: Profile not found.
 *       500:
 *         description: Server error.
 */
router.get("/:id/completion", profileController.getProfileCompletion);

module.exports = router;
