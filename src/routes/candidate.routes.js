const express = require("express");
const candidateController = require("../controllers/candidate.controller");
const router = express.Router();
import swaggerJsdoc from "swagger-jsdoc";

/**
 * @swagger
 * tags:
 *   name: Candidates
 *   description: Candidate management API
 */

/**
 * @swagger
 * /api/candidates:
 *   post:
 *     summary: Create a new candidate
 *     tags: [Candidates]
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
 *               email:
 *                 type: string
 *               jobId:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, accepted, rejected]
 *             required:
 *               - firstName
 *               - lastName
 *               - email
 *     responses:
 *       201:
 *         description: Candidate created successfully
 */
router.post("/candidates", candidateController.createCandidate);

/**
 * @swagger
 * /api/candidates/{id}:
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
router.get("/candidates/:id", candidateController.getCandidateById);

/**
 * @swagger
 * /api/candidates:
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
router.get("/candidates", candidateController.getCandidates);

/**
 * @swagger
 * /api/candidates/{id}:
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
router.patch("/candidates/:id", candidateController.updateCandidateById);

/**
 * @swagger
 * /api/candidates/{id}/status:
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
router.patch(
  "/candidates/:id/status",
  candidateController.updateCandidateStatus
);

/**
 * @swagger
 * /api/candidates/{id}:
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
router.delete("/candidates/:id", candidateController.deleteCandidateById);

/**
 * @swagger
 * /api/candidates/{candidateId}/delete-rejected:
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
router.delete(
  "/candidates/:candidateId/delete-rejected",
  candidateController.deleteRejectedCandidate
);

/**
 * @swagger
 * /api/candidates/express-interest:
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
router.post(
  "/candidates/express-interest",
  candidateController.expressInterest
);

/**
 * @swagger
 * /api/candidates/countByStatus/{recruiterId}:
 *   get:
 *     summary: Count candidates by status for a given recruiter
 *     tags: [Candidates]
 *     description: Retrieve counts of candidates grouped by their status (interested, shortlisted, rejected, accepted) for a specific recruiter.
 *     parameters:
 *       - in: path
 *         name: recruiterId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the recruiter whose candidates' statuses are being counted.
 *     responses:
 *       200:
 *         description: Successfully retrieved candidate counts by status.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Candidate counts retrieved successfully
 *                 counts:
 *                   type: object
 *                   additionalProperties:
 *                     type: integer
 *                   example:
 *                     interested: 5
 *                     shortlisted: 3
 *                     rejected: 2
 *                     accepted: 4
 *       400:
 *         description: Missing or invalid recruiterId.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: recruiterId is required
 *       500:
 *         description: Server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Server error. Could not count candidates by status.
 */
router.get(
  "/candidates/countByStatus/:recruiterId",
  candidateController.countCandidatesByStatus
);

module.exports = router;
