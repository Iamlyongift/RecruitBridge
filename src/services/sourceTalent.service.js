const SourceTalent = require('../models/sourceTalent');
const getAIJobMatches = require('../utils/functions/getAIJobMatches');

exports.createJob = async(jobData) => {
    const newJob = new SourceTalent(jobData);
    return await newJob.save();
};

exports.getAllJobs = async() => {
    return await SourceTalent.find();
};

exports.getJobsByCreatorId = async (creatorId) => {
    return await SourceTalent.find({ createdBy: creatorId });
};

exports.getJobById = async(jobId) => {
    return await SourceTalent.findById(jobId);
};

exports.updateJobById = async(jobId, jobData) => {
    return await SourceTalent.findByIdAndUpdate(jobId, jobData, { new: true });
};

exports.deleteJobById = async(jobId) => {
    return await SourceTalent.findByIdAndDelete(jobId);
}

exports.getJobCount = async () => {
    return await SourceTalent.countDocuments();
};

exports.getJobCountByCreatorId = async (creatorId) => {
    return await SourceTalent.countDocuments({ createdBy: creatorId });
};

exports.searchJobs = async (query, page, limit) => {
    const filter = {};

    if (query.jobTitle) {
        filter.jobTitle = { $regex: query.jobTitle, $options: "i" };
    }

    if (query.requiredSkills?.length > 0) {
        filter.requiredSkills = { $all: query.requiredSkills };
    }

    if (query.requiredExperience?.length > 0) {
        filter.requiredExperience = { $in: query.requiredExperience };
    }

    if (query.educationRequirements?.length > 0) {
        filter.educationRequirements = { $in: query.educationRequirements };
    }

    if (query.certifications?.length > 0) {
        filter.certifications = { $in: query.certifications };
    }

    if (query.jobLocation) {
        filter.jobLocation = { $regex: query.jobLocation, $options: "i" };
    }

    if (query.state?.length > 0) {
        filter.state = { $in: query.state };
    }

    if (query.salaryRange) {
        filter.salaryRange = { $regex: query.salaryRange, $options: "i" };
    }

    if (query.jobType) {
        filter.jobType = query.jobType;
    }

    if (query.workArrangement) {
        filter.workArrangement = query.workArrangement;
    }

    if (query.industry) {
        filter.industry = { $regex: query.industry, $options: "i" };
    }

    if (query.requiredLanguages?.length > 0) {
        filter.requiredLanguages = { $all: query.requiredLanguages };
    }

    if (query.availability) {
        filter.availability = query.availability;
    }

    if (query.additionalFilters) {
        filter.additionalFilters = { $regex: query.additionalFilters, $options: "i" };
    }

    if (query.jobDescription) {
        filter.jobDescription = { $regex: query.jobDescription, $options: "i" };
    }

    if (query.desiredCandidateAttributes) {
        filter.desiredCandidateAttributes = { $regex: query.desiredCandidateAttributes, $options: "i" };
    }

    const jobs = await SourceTalent.find(filter)
        .skip((page - 1) * limit)
        .limit(limit);

    const totalJobs = await SourceTalent.countDocuments(filter);

    return {
        jobs,
        totalJobs,
        totalPages: Math.ceil(totalJobs / limit),
        currentPage: page,
    };
};

exports.getAIJobMatches = async (jobId) => {
  try {
    const apiResponse = await this.getAIJobMatches(jobId);
    return apiResponse;
  } catch (error) {
    throw new Error('Failed to retrieve AI job matches: ' + error.message);
  }
};