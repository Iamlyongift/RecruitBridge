const mongoose = require('mongoose');
const mongooseSchemaConfig = require('../utils/config/mongooseSchemaConfig');

const subscriptionSchema = new mongoose.Schema({
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        plan: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Plan',
            required: true,
        },
        startDate: Date,
        endDate: Date,
        status: {
            type: String,
            enum: ['Active', 'Expired', 'Cancelled'],
            efault: 'Active'
        }
    },
    mongooseSchemaConfig
);

module.exports.Subscription = mongoose.model('Subscription', subscriptionSchema);