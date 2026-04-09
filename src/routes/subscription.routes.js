const express = require('express');
const subscriptionController = require('../controllers/subscription.controller');
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Subscription
 *   description: Subscription management and transactions
 */

/**
 * @swagger
 * /api/subscription/plans:
 *   get:
 *     summary: Get available subscription plans
 *     tags: [Subscription]
 *     responses:
 *       200:
 *         description: List of subscription plans
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   planName:
 *                     type: string
 *                     description: Name of the subscription plan
 *                     example: Premium Plan
 *                   price:
 *                     type: number
 *                     description: Price of the subscription plan
 *                     example: 19.99
 *                   duration:
 *                     type: string
 *                     description: Duration of the plan (e.g., monthly, yearly)
 *                     example: "1 month"
 *                   features:
 *                     type: array
 *                     items:
 *                       type: string
 *                     description: List of features included in the plan
 *                     example: ["Unlimited access", "Priority support"]
 *                   status:
 *                     type: string
 *                     description: Status of the plan (e.g., active, inactive)
 *                     example: active
 *       404:
 *         description: No subscription plans found
 */
router.get('/plans', subscriptionController.getPlans);

/**
 * @swagger
 * /api/subscription/change-plan:
 *   post:
 *     summary: Change the current subscription plan
 *     tags: [Subscription]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 description: ID of the user changing the plan
 *                 example: "60c72b2f5f1b2c0015f9a29c"
 *               newPlanId:
 *                 type: string
 *                 description: ID of the new subscription plan
 *                 example: "premium"
 *     responses:
 *       200:
 *         description: Subscription plan changed successfully
 *       400:
 *         description: Invalid data or plan change request
 *       404:
 *         description: User or plan not found
 */
router.post('/change-plan', subscriptionController.changePlan);

/**
 * @swagger
 * /api/subscription/transactions:
 *   get:
 *     summary: Get user transaction history
 *     tags: [Subscription]
 *     parameters:
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the user to retrieve transactions for
 *     responses:
 *       200:
 *         description: Transaction history retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   transactionId:
 *                     type: string
 *                     description: Unique ID of the transaction
 *                     example: "tx_123456"
 *                   userId:
 *                     type: string
 *                     description: ID of the user who made the transaction
 *                     example: "60c72b2f5f1b2c0015f9a29c"
 *                   planName:
 *                     type: string
 *                     description: Name of the plan involved in the transaction
 *                     example: "Premium Plan"
 *                   amount:
 *                     type: number
 *                     description: Amount of the transaction
 *                     example: 19.99
 *                   date:
 *                     type: string
 *                     format: date-time
 *                     description: Date and time of the transaction
 *                     example: "2024-11-01T12:34:56Z"
 *       404:
 *         description: No transactions found for the user
 */
router.get('/transactions', subscriptionController.getTransactions);

/**
 * @swagger
 * /api/subscription/add-transaction:
 *   post:
 *     summary: Add a new transaction
 *     tags: [Subscription]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 description: ID of the user making the transaction
 *                 example: "60c72b2f5f1b2c0015f9a29c"
 *               planId:
 *                 type: string
 *                 description: ID of the subscription plan being purchased
 *                 example: "premium"
 *               amount:
 *                 type: number
 *                 description: Amount of the transaction
 *                 example: 19.99
 *               date:
 *                 type: string
 *                 format: date-time
 *                 description: Date and time of the transaction
 *                 example: "2024-11-01T12:34:56Z"
 *     responses:
 *       201:
 *         description: Transaction added successfully
 *       400:
 *         description: Invalid transaction data
 */
router.post('/add-transaction', subscriptionController.addTransaction);

module.exports = router;