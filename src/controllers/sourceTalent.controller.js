const sourceTalentService = require('../services/sourceTalent.service');

exports.createJob = async (req, res) => {
    try {
        const jobData = { ...req.body, createdBy: req?.user?.id ||"676eeeeafffb48589a5da1e0" };
        console.log({ jobData });
        const newJob = await sourceTalentService.createJob(jobData);

        res.status(201).json({
            message: "Job created successfully",
            job: newJob
        });
    } catch (error) {
        console.log({error})
        res.status(400).json({
            message: "Failed to create job. Please check your input and try again.",
            error: error.message
        });
    }
};

exports.getAllJobs = async (req, res) => {
    try {
        const jobs = await sourceTalentService.getAllJobs();
        res.json({
            message: "Jobs retrieved successfully",
            totalJobs: jobs.length,
            jobs
        });
    } catch (error) {
        res.status(500).json({
            message: "Something went wrong while retrieving jobs. Please try again later.",
            error: error.message
        });
    }
};

exports.getJobsByCreatorId = async (req, res) => {
    try {
        const jobs = await sourceTalentService.getJobsByCreatorId(req.params.id);
        if (jobs.length === 0) {
            return res.status(404).json({ message: "No jobs found for this creator. Please check the creator ID and try again." });
        }
        res.json({
            message: "Jobs retrieved successfully",
            totalJobs: jobs.length,
            jobs
        });
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve jobs for this creator. Please try again later.",
            error: error.message
        });
    }
};

exports.getJobById = async (req, res) => {
    try {
        const job = await sourceTalentService.getJobById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: "Job not found. Please verify the job ID and try again." });
        }
        res.json({
            message: "Job details retrieved successfully",
            job
        });
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving job details. Please try again later.",
            error: error.message
        });
    }
};

exports.updateJobById = async (req, res) => {
    try {
        const updatedJob = await sourceTalentService.updateJobById(req.params.id, req.body);
        if (!updatedJob) {
            return res.status(404).json({ message: "Job not found. Please verify the job ID and try again." });
        }
        res.json({
            message: "Job updated successfully",
            job: updatedJob
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to update job. Ensure your request contains valid data.",
            error: error.message
        });
    }
};

exports.deleteJobById = async (req, res) => {
    try {
        const deletedJob = await sourceTalentService.deleteJobById(req.params.id);
        if (!deletedJob) {
            return res.status(404).json({ message: "Job not found. It may have already been deleted." });
        }
        res.json({ message: "Job deleted successfully" });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting job. Please try again later.",
            error: error.message
        });
    }
};

exports.getJobCount = async (req, res) => {
    try {
        const count = await sourceTalentService.getJobCount();
        res.json({
            message: "Job count retrieved successfully",
            totalJobs: count
        });
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve job count. Please try again later.",
            error: error.message
        });
    }
};

exports.getJobCountByCreatorId = async (req, res) => {
    try {
        const count = await sourceTalentService.getJobCountByCreatorId(req.params.id);
        res.json({
            message: "Job count by creator retrieved successfully",
            totalJobsByCreator: count
        });
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve job count for this creator. Please try again later.",
            error: error.message
        });
    }
};

exports.searchJobs = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const result = await sourceTalentService.searchJobs(req.query, page, limit);

        if (result.jobs.length === 0) {
            return res.status(404).json({ message: "No jobs found matching your criteria. Try refining your search." });
        }

        res.json({
            message: "Jobs retrieved successfully",
            totalJobs: result.total,
            jobs: result.jobs
        });
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving jobs. Please try again later.",
            error: error.message
        });
    }
};

exports.getAIJobMatches = async (req, res) => {
    try {
        const { jobId } = req.params;
        if (!jobId) {
            return res.status(400).json({ message: "Job ID is required. Please provide a valid job ID and try again." });
        }

        const apiResponse = await sourceTalentService.getAIJobMatches(jobId);

        return res.status(200).json({
            message: "Job matches retrieved successfully",
            matches: apiResponse
        });
    } catch (error) {
        console.error("Error retrieving job matches:", error.message);
        return res.status(500).json({
            message: "Failed to retrieve job matches. Please try again later.",
            error: error.message
        });
    }
};
