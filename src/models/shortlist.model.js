const mongoose = require("mongoose");

const ShortlistSchema = new mongoose.Schema(
  {
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    jobseekerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicate shortlisting
ShortlistSchema.index({ recruiterId: 1, jobseekerId: 1 }, { unique: true });

// export default mongoose.model("Shortlist", ShortlistSchema);
module.exports = mongoose.model("Shortlist", ShortlistSchema);
