const mongoose = require('mongoose');
const mongooseSchemaConfig = require('../utils/config/mongooseSchemaConfig');

const planSchema = new mongoose.Schema({
        name: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        features: {
            type: [String],
            required: true,
        },
        billingCycle: {
            type: String,
            enum: ['monthly', 'yearly'],
            required: true,
        }
    },
    mongooseSchemaConfig
);
module.exports.Plan = mongoose.model('Plan', planSchema);