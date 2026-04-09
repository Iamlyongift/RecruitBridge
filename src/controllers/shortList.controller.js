const Shortlist = require("../models/shortlist.model");

/**
 * Shortlist a jobseeker
 */
exports.shortlistJobseeker = async (req, res) => {
  try {
    const { jobseekerId } = req.body;
    const recruiterId = req.user._id;

    // Check if jobseeker is already shortlisted
    const existingShortlist = await Shortlist.findOne({
      recruiterId,
      jobseekerId,
    });
    if (existingShortlist) {
      return res.status(400).json({ message: "Jobseeker already shortlisted" });
    }

    const shortlist = new Shortlist({ recruiterId, jobseekerId });
    await shortlist.save();

    res.status(201).json({ message: "Jobseeker shortlisted", shortlist });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all shortlisted jobseekers for a recruiter
 */
exports.getShortlistedJobseekers = async (req, res) => {
  try {
    const recruiterId = req.user._id;
    const shortlisted = await Shortlist.find({ recruiterId }).populate(
      "jobseekerId",
      "name email profilePicture"
    );

    res.json(shortlisted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Remove a jobseeker from the shortlist
 */
exports.removeShortlistedJobseeker = async (req, res) => {
  try {
    const { jobseekerId } = req.params;
    const recruiterId = req.user._id;

    const removed = await Shortlist.findOneAndDelete({
      recruiterId,
      jobseekerId,
    });

    if (!removed) {
      return res
        .status(404)
        .json({ message: "Jobseeker not found in shortlist" });
    }

    res.json({ message: "Jobseeker removed from shortlist" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
