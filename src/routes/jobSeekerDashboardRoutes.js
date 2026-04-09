const express = require('express');
const {authMiddleware} = require('../middleware/auth.middleware');
const { jobMatchesCount, rejectedJobMatchesCount, shortlistedJobMatchesCount, jobMatches, jobMatchesAnalytics, updatedJobMatchesCount } = require('../controllers/jobSeekerDashboard');

const router = express.Router();



/**
 * @swagger
 * tags:
 *   name: Job Seeker Dashboard
 *   description: Summay of job matches
 */


/**
 *  @swagger
 *  /api/dashboard/job-matches-count:
 *    get:
 *      summary: Number of Job Matches
 *      description: Allows a job seeker to view number of job matches.
 *      tags: [Job Seeker Dashboard]
 *      security:
 *        - bearerAuth: []
 *      responses:
 *        200:
 *          description: Total job matches retrieved.
 *        404:
 *          description: User not found.
 */

router.get('/job-matches-count', authMiddleware, jobMatchesCount)


/**
 *  @swagger
 *  /api/dashboard/updated-job-matches-count:
 *    get:
 *      summary: Number of Updated Job Matches
 *      description: Allows a job seeker to view number of updated job matches.
 *      tags: [Job Seeker Dashboard]
 *      security:
 *        - bearerAuth: []
 *      responses:
 *        200:
 *          description: Updated job matches retrieved.
 *        404:
 *          description: User not found.
 */

router.get('/updated-job-matches-count', authMiddleware, updatedJobMatchesCount)


/**
 *  @swagger
 *  /api/dashboard/job-matches/analytics:
 *    get:
 *      summary: Job Matches Analytics
 *      description: Retrieve analytics data for job matches, including total, rejected, shortlisted, and monthly trends.
 *      tags: [Job Seeker Dashboard]
 *      security:
 *        - bearerAuth: []
 *      responses:
 *        200:
 *          description: Job matches analytics retrieved successfully.
 *        404:
 *          description: User not found.
 */

router.get('/job-matches/analytics', authMiddleware, jobMatchesAnalytics)


/**
 *  @swagger
 *  /api/dashboard/job-matches/rejected:
 *    get:
 *      summary: Number of rejected Job Matches
 *      description: Allows a job seeker to view number of rejected job matches.
 *      tags: [Job Seeker Dashboard]
 *      security:
 *        - bearerAuth: []
 *      responses:
 *        200:
 *          description: Rejected job matches retrieve.
 *        404:
 *          description: User not found.
 */
router.get('/job-matches/rejected', authMiddleware, rejectedJobMatchesCount)


/**
 *  @swagger
 *  /api/dashboard/job-matches/shortlisted:
 *    get:
 *      summary: Number of shortlisted Job Matches
 *      description: Allows a job seeker to view number of shortlisted job matches.
 *      tags: [Job Seeker Dashboard]
 *      security:
 *        - bearerAuth: []
 *      responses:
 *        200:
 *          description: Shortlisted job matches retrieve.
 *        404:
 *          description: User not found.
 */
router.get('/job-matches/shortlisted', authMiddleware, shortlistedJobMatchesCount)


/**
 *  @swagger
 *  /api/dashboard/job-matches:
 *    get:
 *      summary: View all Job Matches
 *      description: Allows a job seeker to view number of rejected job matches.
 *      tags: [Job Seeker Dashboard]
 *      security:
 *        - bearerAuth: []
 *      responses:
 *        200:
 *          description: All job matches retrieve.
 *        404:
 *          description: User not found.
 */
router.get('/job-matches', authMiddleware, jobMatches)




module.exports = router;