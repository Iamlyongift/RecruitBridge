const express = require('express');
const jobSeekerController = require('../controllers/jobSeeker.controller');
const candidateController = require('../controllers/candidate.controller');
const { adminGuard } = require('../guards/admin.guard');
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Candidates
 *   description: Candidate management API
 */

/**
 * @swagger
 * /api/candidate/candidates/{id}:
 *   get:
 *     summary: Get a candidate by ID
 *     tags: [Candidates]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Candidate ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Candidate found
 *       404:
 *         description: Candidate not found
 */
router.get('/candidates/:id', jobSeekerController.getJobSeekerById);

/**
 * @swagger
 * /api/candidate/candidates:
 *   get:
 *     summary: Get all candidates with optional filters
 *     tags: [Candidates]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, accepted, rejected]
 *       - in: query
 *         name: searchTerm
 *         schema:
 *           type: string
 *       - in: query
 *         name: jobId
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of candidates
 */
router.get('/candidates', jobSeekerController.getJobSeeker);

/**
 * @swagger
 * /api/candidate/candidates/{id}:
 *   patch:
 *     summary: Update candidate by ID
 *     tags: [Candidates]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Candidate ID
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *     responses:
 *       200:
 *         description: Candidate updated successfully
 */
router.patch('/candidates/:id', jobSeekerController.updateJobSeekerById);

/**
 * @swagger
 * /api/candidate/candidates/{id}/status:
 *   patch:
 *     summary: Update candidate status
 *     tags: [Candidates]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: body
 *         name: status
 *         required: true
 *         schema:
 *           type: object
 *           properties:
 *             status:
 *               type: string
 *               enum: [pending, accepted, rejected]
 *     responses:
 *       200:
 *         description: Candidate status updated
 */
router.patch('/candidates/:id/status', adminGuard, jobSeekerController.updateJobSeekerStatus);

/**
 * @swagger
 * /api/candidate/candidates/{id}:
 *   delete:
 *     summary: Delete a candidate
 *     tags: [Candidates]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Candidate deleted successfully
 */
router.delete('/candidates/:id', adminGuard, jobSeekerController.deleteJobSeekerById);

/**
 * @swagger
 * /api/candidate/candidates/{candidateId}/delete-rejected:
 *   delete:
 *     summary: Delete a rejected candidate
 *     tags: [Candidates]
 *     parameters:
 *       - in: path
 *         name: candidateId
 *         required: true
 *         schema:
 *           type: string
 *           example: "64a7b812e45312345b76e920"
 *         description: The ID of the rejected candidate
 *     responses:
 *       200:
 *         description: Candidate rejected and deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Candidate rejected and deleted successfully.
 *       404:
 *         description: Candidate not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Candidate not found.
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Server error. Could not delete candidate.
 */
router.delete('/candidates/:candidateId/delete-rejected', adminGuard, jobSeekerController.deleteRejectedJobSeeker);

/**
 * @swagger
 * /api/candidate/candidates/express-interest:
 *   post:
 *     summary: Express interest in a job for a candidate
 *     tags: [Candidates]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               candidateId:
 *                 type: string
 *                 example: "64a7b812e45312345b76e920"
 *                 description: The ID of the candidate expressing interest
 *               jobId:
 *                 type: string
 *                 example: "64b8c321f1234d098c76e710"
 *                 description: The ID of the job
 *     responses:
 *       200:
 *         description: Interest expressed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Interest expressed successfully.
 *                 candidate:
 *                   type: object
 *                   example: 
 *                     id: "64a7b812e45312345b76e920"
 *                     name: "John Doe"
 *                     jobInterest: "64b8c321f1234d098c76e710"
 *       404:
 *         description: Candidate not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Candidate not found.
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Server error. Could not express interest.
 */
router.post('/candidates/express-interest', jobSeekerController.expressInterest);

/**
 * @swagger
 * /api/candidate/candidates/{id}/chat:
 *   post:
 *     summary: Add a message to a candidate's chat history
 *     tags: [Chat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Candidate ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 description: The chat message
 *               sender:
 *                 type: string
 *                 enum: [recruiter, jobseeker] 
 *                 description: The sender of the message
 *             required:
 *               - message
 *               - sender
 *     responses:
 *       200:
 *         description: Message added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   message:
 *                     type: string
 *                   sender:
 *                     type: string
 *                   timestamp:
 *                     type: string
 *                     format: date-time
 *       400:
 *         description: Invalid sender or bad request
 *       404:
 *         description: Candidate not found
 *       500:
 *         description: Internal server error
 */
router.post('/candidates/:id/chat', jobSeekerController.addMessage);

/**
 * @swagger
 * /api/candidate/candidates/{id}/reject:
 *   post:
 *     summary: Reject a candidate with a comment
 *     tags: [Candidates]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Candidate ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason:
 *                 type: string
 *                 description: The reason for rejection
 *             required:
 *               - reason
 *     responses:
 *       200:
 *         description: Candidate rejected successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Candidate rejected successfully
 *                 candidate:
 *                   type: object
 *       404:
 *         description: Candidate not found
 *       500:
 *         description: Internal server error
 */
router.post('/candidates/:id/reject', adminGuard, jobSeekerController.rejectJobSeeker);


module.exports = router