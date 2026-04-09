const { PaymentMethod } = require('../models/payment.model');
exports.addOrUpdatePaymentMethod = async(userId, cardDetails) => {
    return PaymentMethod.findOneAndUpdate({ userId }, {...cardDetails, isDefault: true }, { new: true, upsert: true });
};

exports.getPaymentMethods = async(userId) => {
    return PaymentMethod.find({ userId });
};