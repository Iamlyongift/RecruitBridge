const Job = require("../models/sourceTalent");

const getItemOwnerId = async (jobId) => {
  const job = await Job.findById(jobId);
  if (!job) throw new Error("Job not found");
  return job.createdBy; 
};

module.exports = { getItemOwnerId };
