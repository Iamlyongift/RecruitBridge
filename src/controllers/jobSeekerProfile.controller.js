const User = require("../models/user.model");
const upload = require("../configs/multer");
const bcrypt = require("bcryptjs");

exports.updateJobSeekerProfile = async (req, res) => {
  upload.any()(req, res, async (err) => {
    if (err) {
      return res.status(500).send(err.message);
    }
    console.log(4444444, { body: req.body });
    if (req.user.id !== req.params.id) {
      return res.status(403).json("Unauthorized to update this profile.");
    }

    try {
      const files = req.files || [];
      console.log(111, req.body);

      const parseField = (field) => {
        console.log("parsefield");
        if (typeof field === "string") {
          try {
            const parsedField = JSON.parse(field);
            console.log(111, JSON.parse(field));
            return parsedField;
          } catch (e) {
            console.error(
              `Error parsing field: ${field} - ${
                e.message
              } type: ${typeof field}`
            );
            return field;
          }
        }

        if (typeof field === "object" && field !== null) {
          return field;
        }

        return field || null;
      };

      if (req.body.education)
        req.body.education = parseField(req.body.education);
      if (req.body.experience)
        req.body.experience = parseField(req.body.experience);
      if (req.body.experiences)
        req.body.experiences = parseField(req.body.experiences);
      if (req.body.jobSettings)
        req.body.jobSettings = parseField(req.body.jobSettings);
      if (req.body.certifications)
        req.body.certifications = parseField(req.body.certifications);
      if (req.body.skills) req.body.skills = parseField(req.body.skills);
      if (req.body.jobTitle) req.body.jobTitle = parseField(req.body.jobTitle);
      if (req.body.comment) req.body.comment = parseField(req.body.comment);
      if (req.body.certificationMediaUrls)
        req.body.certificationMediaUrls = parseField(
          req.body.certificationMediaUrls
        );
      if (req.body.educationMediaUrls)
        req.body.educationMediaUrls = parseField(req.body.educationMediaUrls);

      const existingProfile = await User.findById(req.params.id);
      if (!existingProfile) {
        return res.status(404).json("Profile not found.");
      }

      // Loop through files and handle them correctly
      files.forEach((file) => {
        console.log("file");
        console.log(file);

        const fieldnameMatch = file.fieldname.match(
          /(educationMediaUrl|certificationMediaUrl)-(\d+)/
        );
        console.log({ fieldnameMatch });

        if (fieldnameMatch) {
          const fieldType = fieldnameMatch[1]; // e.g., "educationMediaUrl"
          const id = fieldnameMatch[2]; // The ID extracted from the fieldname

          // Get existing data for that field type
          const existingData = existingProfile[`${fieldType}s`] || [];
          console.log({ existingData, fieldType, id, existingProfile });

          const index = existingData.findIndex((entry) => entry.id === id);
          if (index !== -1) {
            // Update the existing entry
            existingData[index].url = file.path;
            existingData[index].originalName = file.originalname;
          } else {
            // Add a new entry
            existingData.push({
              id: id, // The extracted ID
              url: file.path, // The file path (URL)
              originalName: file.originalname,
            });
            console.log({ existingData });
          }

          // Assign back the updated data to the req.body
          req.body[`${fieldType}s`] = existingData;
        } else {
          req.body[file.fieldname] = req.body[file.fieldname] || [];
          req.body[file.fieldname] = file.path;
        }
      });

      // Validate email format
      const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9]{2,6}$/;
      if (req.body.email && !emailRegex.test(req.body.email)) {
        return res.status(400).json("Invalid email format.");
      }

      // Handle experiences if provided
      if (req.body.experiences) {
        console.log("exps");
        console.log("exps", req.body);

        const experiences = Array.isArray(req.body.experiences)
          ? req.body.experiences
          : JSON.parse(req.body.experiences); // Parse if it's a string

        if (Array.isArray(experiences)) {
          req.body.experiences = experiences.map((exp) => {
            if (exp.isCurrentRole) {
              exp.endDate = "present";
            }
            return exp;
          });
        } else if (experiences.isCurrentRole) {
          experiences.endDate = "present";
        }

        req.body.experiences = experiences;
      }

      const { password, oldPassword, confirmPassword } = req.body;

      // Find the user
      const jobSeekerProfile = await User.findById(req.params.id);
      if (!jobSeekerProfile) {
        return res.status(404).json("Profile not found!");
      }

      // If password is being updated, validate old password and confirmPassword
      if (password) {
        if (!oldPassword) {
          return res.status(400).json("Old password is required!");
        }
        if (!confirmPassword) {
          return res.status(400).json("Confirm password is required!");
        }

        // Check if old password matches the stored password
        const isMatch = await bcrypt.compare(
          oldPassword,
          jobSeekerProfile.password
        );
        if (!isMatch) {
          return res.status(400).json("Old password is incorrect!");
        }

        // Ensure new password and confirm password match
        if (password !== confirmPassword) {
          return res.status(400).json("Passwords do not match!");
        }

        // Hash the new password before updating
        const salt = await bcrypt.genSalt(10);
        req.body.password = await bcrypt.hash(password, salt);
      }

      // if (req.body.jobSettings) req.body.jobSettings = null;

      const updatedProfile = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      ).select("-password");

      if (!updatedProfile) {
        return res.status(404).json("Profile not found!");
      }

      res.status(200).json({
        message: "Profile updated successfully!",
        profile: updatedProfile,
      });
    } catch (error) {
      console.error(error.message);
      res
        .status(500)
        .json(`Server error while updating profile. ${error.message}`);
    }
  });
};
