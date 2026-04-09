const mongoose = require('mongoose');
const { experienceLevelEnum } = require('../utils/enums/requiredExperience.enum');
const { jobTypeEnum } = require('../utils/enums/jobType.enum');
const { salaryRangeEnum } = require('../utils/enums/salaryRange.enum');
const { workArrangementEnum } = require('../utils/enums/workArrangement.enum');
const { industryEnum } = require('../utils/enums/industry.enum');
const { additionalFilterEnum } = require('../utils/enums/additionalFilter.enum');
const { availabilityEnum } = require('../utils/enums/availability.enum');
const mongooseSchemaConfig = require('../utils/config/mongooseSchemaConfig');

const sourceTalentSchema = new mongoose.Schema({
        jobTitle: {
            type: String,
            required: true,
        },
        requiredExperience: {
            type: Number,
            required: true,
            // enum: experienceLevelEnum,
        },
        certifications: {
            type: [String],
            required: true,
        },
        salaryRange: {
            type: Number,
            // enum: salaryRangeEnum,
            required: false,
        },
        workArrangement: {
            type: String,
            // enum: workArrangementEnum,
            required: true,
        },
        requiredLanguages: {
            type: [String],
            required: true,
        },
        additionalFilters: {
            type: String,
            // enum: additionalFilterEnum,
            // required: true,
        },
        desiredCandidateAttributes: {
            type: [String],
            required: true,
        },
        requiredSkills: {
            type: [String],
            required: true,
        },
        educationRequirements: {
            type: [String],
            required: true,
        },
        jobLocation: {
            type: String,
            required: true,
        },
        state: {
            type: [String],
            required: true,
        },
        // state: {
        //     type: [String],
        //     required: true,
        // },
        jobType: {
            type: String,
            // enum: jobTypeEnum,
            required: true,
        },
        industry: {
            type: String,
            // enum: industryEnum,
            // required: true,
        },
        availability: {
            type: String,
            // enum: availabilityEnum,
            required: false,
        },
        jobDescription: {
            type: String,
            required: true,
        },
        emailNotification: {
            type: Boolean,
            default: false,
        },
        inAppNotification: {
            type: Boolean,
            default: false,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
    },
    {
        timestamps: true,
        ...mongooseSchemaConfig 
    }
);

module.exports = mongoose.model('SourceTalent', sourceTalentSchema);
