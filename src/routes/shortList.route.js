const express = require("express");
const router = express.Router();

const {
  shortlistJobseeker,
  getShortlistedJobseekers,
  removeShortlistedJobseeker,
} = require("../controllers/shortList.controller");
const { authMiddleware } = require("../middleware/auth.middleware");

// Route to shortlist a jobseeker
router.post("/", authMiddleware, shortlistJobseeker);

// Route to get all shortlisted jobseekers for the recruiter
router.get("/", authMiddleware, getShortlistedJobseekers);

// Route to remove a jobseeker from the shortlist
router.delete("/:jobseekerId", authMiddleware, removeShortlistedJobseeker);

module.exports = router;
