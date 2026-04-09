
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const { statusEnum } = require("../utils/enums/candidateStatus.enum");
const { availabilityEnum } = require("../utils/enums/availability.enum");
const { industryEnum } = require("../utils/enums/industry.enum");
const { jobTypeEnum } = require("../utils/enums/jobType.enum");
const { salaryRangeEnum } = require("../utils/enums/salaryRange.enum");
const { roleTypeEnum } = require("../utils/enums/roleType.enum");
const { workArrangementEnum } = require("../utils/enums/workArrangement.enum");
const { RoleTypeEnum } = require("../utils/enums/roleType.enum");
const {
  mongooseSchemaConfig,
} = require("../utils/config/mongooseSchemaConfig");
const certificationSchema = require("./certification.model");
const educationSchema = require("./education.model");
const experienceSchema = require("./experience.model");

// Define the chat history and comment schemas as before
const chatHistorySchema = new mongoose.Schema({
  message: { type: String, required: true },
  sender: { type: String, enum: ["jobSeeker", "recruiter"], required: true },
  timestamp: { type: Date, default: Date.now },
});

const commentSchema = new mongoose.Schema({
  reason: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

// User schema with embedded certification, education, and experience arrays
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: false,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: RoleTypeEnum,
      required: true,
    },
    isVerified: {
      type: Boolean,
    },
    status: {
      type: String,
      enum: statusEnum,
      // index: true,
    },
    profilePhoto: {
      type: String,
    },
    resume: {
      type: String,
    },
    jobTitle: {
      type: [String],
    },
    careerSummary: {
      type: String,
    },
    firstName: {
      type: String,
    },
    lastName: {
      type: String,
    },
    linkedinUrl: {
      type: String,
    },
    address: {
      type: String,
    },
    profileSummary: {
      strength: {
        type: String,
      },
      weakness: {
        type: String,
      },
    },
    education: [educationSchema], // Embedded array for education
    industry: {
      type: String,
      enum: industryEnum,
    },
    availableForWork: {
      type: Boolean,
    },
    skills: {
      type: [String],
    },
    portfolioLink: {
      type: String,
    },
    additionalPortfolioLink: {
      type: String,
    },
    experience: {
      label: { type: String }, // Updated to String
      value: { type: String },
    },
    experiences: [experienceSchema],
    certifications: [certificationSchema],
    certificationMediaUrls: [
      {
        id: { type: String }, // Updated to String
        url: { type: String },
      },
    ],
    educationMediaUrls: [
      {
        id: { type: String },
        url: { type: String },
        originalName: { type: String },
      },
    ],
    jobSettings: {
      desiredJobLocationCountry: {
        type: [String],
      },
      desiredJobLocationState: {
        type: [String],
      },
      preferredSalaryRange: {
        type: [Number],
        // enum: salaryRangeEnum,
      },
      jobType: {
        type: [String],
        enum: jobTypeEnum,
      },
      workArrangements: {
        type: [String],
        enum: workArrangementEnum,
      },
      availability: {
        type: String,
        enum: availabilityEnum,
      },
      languages: {
        id: { type: String },
        url: { type: String },
      },
    },
    reference: {
      type: String,
    },
    bio: {
      type: String,
    },
    interestedAt: {
      type: Date,
      default: Date.now,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SourceTalent",
      index: true,
    },
    comment: [commentSchema],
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
    },
    passwordResetToken: {
      type: String,
    },
    passwordResetTokenExpires: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
  mongooseSchemaConfig
);

// Hash password
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Reset password
userSchema.methods.createResetPasswordToken = function () {
  const resetToken = crypto.randomBytes(32).toString("hex");

  this.passwordResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  this.passwordResetTokenExpires = Date.now() + 10 * 60 * 1000;

  return resetToken;
};

module.exports = mongoose.model("User", userSchema);
