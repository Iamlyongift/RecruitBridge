const mongoose = require('mongoose');
const  { statusEnum }  = require('../utils/enums/candidateStatus.enum');
const { mongooseSchemaConfig } = require('../utils/config/mongooseSchemaConfig');

const candidateSchema = new mongoose.Schema({
        firstName: {
            type: String,
            // required: true,
            trim: true,
        },
        lastName: {
            type: String,
            // required: true,
            trim: true,
        },
        middleName: {
            type: String,
            // required: true,
            trim: true,
        },
        email: {
            type: String,
            // required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        status: {
            type: String,
            enum: statusEnum,
            default: statusEnum[0], //Please check this, suggest statusEnum[0]
            index: true,
        },
        jobId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Job',
            required: true,
            index: true,
        },
        updatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        interestedAt: {
            type: Date,
            default: Date.now,
        },
        updatedAt: {
            type: Date,
            default: Date.now,
        },
    },

    mongooseSchemaConfig
);

// Virtual field to get the full name for easier search
candidateSchema.virtual('fullName').get(function() {
    return `${this.firstName} ${this.middleName} ${this.lastName}`;
});

// Index for full name search optimization
candidateSchema.index({ firstName: 'text', lastName: 'text', middleName: 'text' });

// Pre-save hook to update the updatedAt field automatically
candidateSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Candidate', candidateSchema);