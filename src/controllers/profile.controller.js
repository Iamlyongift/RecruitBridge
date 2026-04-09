const profileService = require("../services/profile.service");
const { validationResult } = require("express-validator");

// Add a new profile
exports.addProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation errors",
        errors: errors.array(),
      });
    }
    const newProfile = await profileService.addProfile(req.body);

    res.status(201).json({
      success: true,
      message: "Profile created successfully",
      data: newProfile,
    });
  } catch (error) {
    console.error("Error adding profile:", error);

    let errorMessage = "Server error";
    if (error.name === "ValidationError") {
      errorMessage = "Validation error: " + error.message;
    } else if (error.code === 11000) {
      errorMessage = "Duplicate key error: Email already exists";
    }

    res.status(500).json({
      success: false,
      message: errorMessage,
      error: error.message,
    });
  }
};

// Get profile by ID
exports.getProfileById = async (req, res) => {
  try {
    const profile = await profileService.getProfile(req.params.id);
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all profiles
exports.getAllProfiles = async (req, res) => {
  try {
    const profiles = await profileService.getAllProfiles();
    res.status(200).json(profiles);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const updatedProfile = await profileService.updateProfile(
      req.params.id,
      req.body
    );
    console.log("Received Update Request:", req.body);

    if (!updatedProfile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.status(200).json(updatedProfile);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete profile
exports.deleteProfile = async (req, res) => {
  try {
    const deletedProfile = await profileService.deleteProfile(req.params.id);
    if (!deletedProfile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.status(200).json({ message: "Profile deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Calculate profile completion percentage
exports.getProfileCompletion = async (req, res) => {
  try {
    const completionData = await profileService.calculateProfileCompletion(
      req.params.id
    );
    res.status(200).json(completionData);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.searchUsers = async (req, res) => {
  try {
    const result = await profileService.searchUsers(req.query);
    return res.status(200).json(result);
  } catch (error) {
    console.error("Error searching users: ", error.message); // Log error for debugging
    return res
      .status(500)
      .json({ message: "Error searching users: " + error.message });
  }
};
