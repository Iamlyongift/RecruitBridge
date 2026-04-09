const mongoose = require('mongoose');
const mongooseSchemaConfig = require('../utils/config/mongooseSchemaConfig');

const transactionSchema = new mongoose.Schema({
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        subscription: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Subscription',
            required: true,
        },
        amount: Number,
        date: Date,
        receiptUrl: String,
    },
    mongooseSchemaConfig
);

module.exports.Transaction = mongoose.model('Transaction', transactionSchema);