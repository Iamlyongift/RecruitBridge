const express = require("express");
const sourceTalentController = require("../controllers/sourceTalent.controller");
const {
  authMiddleware,
  authorizeRole,
} = require("../middleware/auth.middleware");
const { hasPermission } = require("../middleware/hasPermission.middleware");
const { checkAdminOrOwner } = require("../middleware/auth.middleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: SourceTalent
 *   description: Source Talent management
 */

/**
 * @swagger
 * /api/source-talent/create:
 *   post:
 *     summary: Create a new source talent entry
 *     tags: [SourceTalent]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - jobTitle
 *               - requiredExperience
 *               - certifications
 *               - workArrangement
 *               - requiredLanguages
 *               - additionalFilters
 *               - desiredCandidateAttributes
 *               - requiredSkills
 *               - educationRequirements
 *               - jobLocation
 *               - state
 *               - jobType
 *               - industry
 *               - jobDescription
 *             properties:
 *               jobTitle:
 *                 type: string
 *               requiredExperience:
 *                 type: array
 *                 items:
 *                   type: number
 *               certifications:
 *                 type: array
 *                 items:
 *                   type: string
 *               salaryRange:
 *                 type: array
 *                 items:
 *                   type: number
 *               workArrangement:
 *                 type: string
 *               requiredLanguages:
 *                 type: array
 *                 items:
 *                   type: string
 *               additionalFilters:
 *                 type: string
 *               desiredCandidateAttributes:
 *                 type: array
 *                 items:
 *                   type: string
 *               requiredSkills:
 *                 type: array
 *                 items:
 *                   type: string
 *               educationRequirements:
 *                 type: array
 *                 items:
 *                   type: string
 *               jobLocation:
 *                 type: string
 *               state:
 *                 type: string
 *               jobType:
 *                 type: string
 *               industry:
 *                 type: string
 *               availability:
 *                 type: array
 *                 items:
 *                   type: string
 *               jobDescription:
 *                 type: string
 *               emailNotification:
 *                 type: boolean
 *                 default: false
 *               inAppNotification:
 *                 type: boolean
 *                 default: false
 *           example:
 *             jobTitle: "Software Engineer"
 *             requiredExperience: [3, 5]
 *             certifications: ["AWS Certified Developer"]
 *             salaryRange: [60000, 80000]
 *             workArrangement: "Remote"
 *             requiredLanguages: ["English"]
 *             additionalFilters: "Must be proficient in React.js"
 *             desiredCandidateAttributes: ["Strong problem-solving skills", "Team player"]
 *             requiredSkills: ["JavaScript", "React", "Node.js"]
 *             educationRequirements: ["Bachelor's Degree in Computer Science"]
 *             jobLocation: "Lagos, Nigeria"
 *             state: "Lagos"
 *             jobType: "Full-time"
 *             industry: "Technology"
 *             availability: ["Immediate"]
 *             jobDescription: "Develop and maintain web applications using React and Node.js."
 *             emailNotification: true
 *             inAppNotification: true
 *     responses:
 *       '201':
 *         description: Created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                 jobTitle:
 *                   type: string
 *                 requiredExperience:
 *                   type: array
 *                   items:
 *                     type: number
 *                 certifications:
 *                   type: array
 *                   items:
 *                     type: string
 *                 workArrangement:
 *                   type: string
 *                 requiredLanguages:
 *                   type: array
 *                   items:
 *                     type: string
 *                 additionalFilters:
 *                   type: string
 *                 desiredCandidateAttributes:
 *                   type: array
 *                   items:
 *                     type: string
 *                 requiredSkills:
 *                   type: array
 *                   items:
 *                     type: string
 *                 educationRequirements:
 *                   type: array
 *                   items:
 *                     type: string
 *                 jobLocation:
 *                   type: string
 *                 state:
 *                   type: string
 *                 jobType:
 *                   type: string
 *                 industry:
 *                   type: string
 *                 availability:
 *                   type: array
 *                   items:
 *                     type: string
 *                 jobDescription:
 *                   type: string
 *                 emailNotification:
 *                   type: boolean
 *                 inAppNotification:
 *                   type: boolean
 *       '400':
 *         description: Bad Request
 */
router.post("/create", authMiddleware, sourceTalentController.createJob);

/**
 * @swagger
 * /api/source-talent/getAll:
 *   get:
 *     summary: Get all source talents
 *     tags: [SourceTalent]
 *     responses:
 *       200:
 *         description: List of source talents
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: Unique ID of the talent
 *                     example: 605c72f45b14f4d19cfc1357
 *                   name:
 *                     type: string
 *                     example: John Doe
 *                   email:
 *                     type: string
 *                     example: johndoe@example.com
 *                   skills:
 *                     type: array
 *                     items:
 *                       type: string
 *                     example: ["JavaScript", "Node.js"]
 *                   experience:
 *                     type: number
 *                     example: 5
 *                   location:
 *                     type: string
 *                     example: New York
 *       400:
 *         description: No source talents found
 */
router.get(
  "/getAll",
  authMiddleware,
  authorizeRole("admin"),
  sourceTalentController.getAllJobs
);

/**
 * @swagger
 * /api/source-talent/recruiter/{id}:
 *   get:
 *     summary: Get all jobs created by a specific user
 *     tags: [SourceTalent]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The recruiter's user ID
 *     responses:
 *       200:
 *         description: List of jobs created by the user.
 *       404:
 *         description: No jobs found for this recruiter.
 *       500:
 *         description: Internal server error.
 */
router.get(
  "/recruiter/:id",
  authMiddleware,
  hasPermission,
  sourceTalentController.getJobsByCreatorId
);

/**
 * @swagger
 * /api/source-talent/getSource/{id}:
 *   get:
 *     summary: Get a source talent by ID
 *     tags: [SourceTalent]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the source talent
 *     responses:
 *       200:
 *         description: Source talent data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: 605c72f45b14f4d19cfc1357
 *                 name:
 *                   type: string
 *                   example: John Doe
 *                 email:
 *                   type: string
 *                   example: johndoe@example.com
 *                 skills:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: ["JavaScript", "Node.js"]
 *                 experience:
 *                   type: number
 *                   example: 5
 *                 location:
 *                   type: string
 *                   example: New York
 *       404:
 *         description: Source talent not found
 */
router.get(
  "/getSource/:id",
  authMiddleware,
  checkAdminOrOwner,
  sourceTalentController.getJobById
);

/**
 * @swagger
 * /api/source-talent/update/{id}:
 *   patch:
 *     summary: Update source talent by ID
 *     tags: [SourceTalent]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the source talent to be updated
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Updated name of the talent
 *               email:
 *                 type: string
 *                 description: Updated email of the talent
 *               skills:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Updated list of skills
 *               experience:
 *                 type: number
 *                 description: Updated years of experience
 *               location:
 *                 type: string
 *                 description: Updated location
 *     responses:
 *       200:
 *         description: Source talent updated successfully
 *       404:
 *         description: Source talent not found
 */
router.patch(
  "/update/:id",
  authMiddleware,
  checkAdminOrOwner,
  sourceTalentController.updateJobById
);

/**
 * @swagger
 * /api/source-talent/delete/{id}:
 *   delete:
 *     summary: Delete source talent by ID
 *     tags: [SourceTalent]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the source talent to be deleted
 *     responses:
 *       200:
 *         description: Source talent deleted successfully
 *       404:
 *         description: Source talent not found
 */
router.delete(
  "/delete/:id",
  authMiddleware,
  checkAdminOrOwner,
  sourceTalentController.deleteJobById
);

/**
 * @swagger
 * /api/source-talent/jobCount:
 *   get:
 *     summary: Get the total number of job posts
 *     tags: [SourceTalent]
 *     responses:
 *       200:
 *         description: Total number of job posts.
 *       500:
 *         description: Internal server error.
 */
router.get("/jobCount", authMiddleware, sourceTalentController.getJobCount);

/**
 * @swagger
 * /api/source-talent/jobCountByRecruiter/{id}:
 *   get:
 *     summary: Get the total number of job posts by a specific recruiter
 *     tags: [SourceTalent]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Recruiter's user ID
 *     responses:
 *       200:
 *         description: Total number of job posts by the recruiter.
 *       500:
 *         description: Internal server error.
 */
router.get(
  "/jobCountByRecruiter/:id",
  authMiddleware,
  hasPermission,
  sourceTalentController.getJobCountByCreatorId
);

/**
 * @swagger
 * /api/source-talent/search:
 *   get:
 *     summary: Search jobs based on multiple parameters with pagination
 *     description: Returns a list of jobs matching the search criteria.
 *     tags: [SourceTalent]
 *     parameters:
 *       - in: query
 *         name: jobTitle
 *         schema:
 *           type: string
 *         description: Partial match for job title
 *       - in: query
 *         name: requiredSkills
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *         description: Array of required skills (exact match)
 *       - in: query
 *         name: requiredExperience
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *         description: Array of required experiences (partial match)
 *       - in: query
 *         name: educationRequirements
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *         description: Array of education requirements (partial match)
 *       - in: query
 *         name: certifications
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *         description: Array of certifications (partial match)
 *       - in: query
 *         name: jobLocation
 *         schema:
 *           type: string
 *         description: Partial match for job location
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *         description: State (partial match)
 *       - in: query
 *         name: salaryRange
 *         schema:
 *           type: string
 *         description: Partial match for salary range
 *       - in: query
 *         name: jobType
 *         schema:
 *           type: string
 *         description: Exact match for job type
 *       - in: query
 *         name: workArrangement
 *         schema:
 *           type: string
 *         description: Exact match for work arrangement (e.g., remote, onsite)
 *       - in: query
 *         name: industry
 *         schema:
 *           type: string
 *         description: Partial match for industry
 *       - in: query
 *         name: requiredLanguages
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *         description: Array of required languages (exact match)
 *       - in: query
 *         name: availability
 *         schema:
 *           type: string
 *         description: Exact match for job availability
 *       - in: query
 *         name: additionalFilters
 *         schema:
 *           type: string
 *         description: Additional filters in a key-value pair format (partial match)
 *       - in: query
 *         name: jobDescription
 *         schema:
 *           type: string
 *         description: Partial match for job description
 *       - in: query
 *         name: desiredCandidateAttributes
 *         schema:
 *           type: string
 *         description: Partial match for desired candidate attributes
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of jobs per page
 *     responses:
 *       200:
 *         description: A paginated list of jobs matching the criteria
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 jobs:
 *                   type: array
 *                   items:
 *                     type: object
 *                 totalJobs:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *                 currentPage:
 *                   type: integer
 *       404:
 *         description: No jobs found matching the criteria
 *       500:
 *         description: Server error
 */
router.get("/search", authMiddleware, sourceTalentController.searchJobs);

/**
 * @swagger
 * /api/source-talent/getAIMatches/{id}:
 *   get:
 *     summary: Get AI job matches based on the provided job ID
 *     tags: [SourceTalent]
 *     description: This endpoint fetches job matches from an external API based on the given job ID.
 *     parameters:
 *       - in: path
 *         name: jobId
 *         required: true
 *         description: The ID of the job to get matches for.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Job matches retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Job matches retrieved successfully
 *                 apiResponse:
 *                   type: object
 *                   example: { "matches": [ ... ] }
 *       400:
 *         description: Job ID is required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Job ID is required
 *       500:
 *         description: Failed to retrieve job matches
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to retrieve job matches
 *                 error:
 *                   type: string
 *                   example: Failed to notify external API
 */

router.get("/getAIMatches/:jobId", sourceTalentController.getAIJobMatches);

module.exports = router;
