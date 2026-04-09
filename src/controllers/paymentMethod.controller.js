const paymentMethodService = require('../services/paymentMethodService');
exports.addPaymentMethod = async(req, res) => {
    const { userId } = req.user;
    const { cardNumber, expiryDate } = req.body;
    try {
        const paymentMethod = await paymentMethodService.addPaymentMethod(userId, cardNumber, expiryDate);
        res.json(paymentMethod);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.getPaymentMethods = async(req, res) => {
    const { userId } = req.user;
    try {
        const paymentMethods = await paymentMethodService.getPaymentMethods(userId);
        res.json(paymentMethods);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};