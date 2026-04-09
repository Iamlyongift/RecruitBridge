const mongoose = require('mongoose');
const { mongooseSchemaConfig } = require('../utils/config/mongooseSchemaConfig');

const otpSchema = new mongoose.Schema({
        otp: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        
        expirationTime: {
            type: Date,
            required: true,
        },
    },
    mongooseSchemaConfig
);

module.exports = mongoose.model('Otp', otpSchema);