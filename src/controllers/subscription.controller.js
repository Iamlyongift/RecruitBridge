const subscriptionService = require('../services/subscription.service');

exports.getPlans = async(req, res) => {
    try {
        const plans = await subscriptionService.getPlans();
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.changePlan = async(req, res) => {
    const { userId } = req.user;
    const { newPlanId } = req.body;
    try {
        const subscription = await subscriptionService.changePlan(userId, newPlanId);
        res.json(subscription);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getTransactions = async(req, res) => {
    const { userId } = req.user;
    try {
        const transactions = await subscriptionService.getTransactions(userId);
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.addTransaction = async(req, res) => {
    const { userId } = req.user;
    const { planId, amount, receiptUrl } = req.body;
    try {
        const transaction = await subscriptionService.addTransaction(userId, planId, amount, receiptUrl);
        res.json(transaction);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};