const { Plan } = require('../models/plan.model');
const { Subscription } = require('../models/subscription.model');
const { Transaction } = require('../models/transaction.model');

exports.getPlans = async() => {
    try {
        const plans = await Plan.find();
        return plans;
    } catch (error) {
        throw new Error('Error fetching plans');
    }
};

exports.changePlan = async(userId, newPlanId) => {
    try {
        const subscription = await Subscription.findOneAndUpdate({ userId }, { planId: newPlanId, nextBillingCycle: getNextBillingDate() }, { new: true });
        return subscription;
    } catch (error) {
        throw new Error('Error changing plan');
    }
};

exports.getTransactions = async(userId) => {
    try {
        const transactions = await Transaction.find({ userId });
        return transactions;
    } catch (error) {
        throw new Error('Error fetching transactions');
    }
};

exports.addTransaction = async(userId, planId, amount, receiptUrl) => {
    try {
        const transaction = new Transaction({
            userId,
            planId,
            amount,
            receiptUrl,
            billingDate: new Date()
        });
        await transaction.save();
        return transaction;
    } catch (error) {
        throw new Error('Error adding transaction');
    }
};

// Helper function to calculate the next billing date based on the plan's billing cycle
function getNextBillingDate() {
    const nextBillingDate = new Date();
    nextBillingDate.setFullYear(nextBillingDate.getFullYear() + 1);
    return nextBillingDate;
}