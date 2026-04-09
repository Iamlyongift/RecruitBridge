
const upload = require("../config/multer");
const User = require("../models/user.model");

exports.updateJobSeekerProfile = async (req, res) => {
	console.log(56789);
	
	upload.any()(req, res, async (err) => {
		if (err) {
			return res.status(500).send(err.message);
		}
		// Ensure the authenticated user is authorized to update the profile
		if (req.user.id !== req.params.id) {
			return res.status(403).json("Unauthorized to update this profile.");
		}

		try {
			const files = req.files || [];
			console.log(files);

			// Fetch the existing user profile to retain existing media URLs
			const existingProfile = await User.findById(req.params.id);
			if (!existingProfile) {
				return res.status(404).json("Profile not found.");
			}

			// Loop through the files and handle them for each media URL field
			files.forEach((file) => {
				// Use a regular expression to extract the number from the fieldname
				const fieldnameMatch = file.fieldname.match(/(educationMediaUrl|certificationMediaUrl)-(\d+)/);
				if (fieldnameMatch) {
					const fieldType = fieldnameMatch[1];  // e.g., "educationMediaUrl" or "certificationMediaUrl"
					const id = fieldnameMatch[2];         // The number extracted from the fieldname

					// Get existing data for the field type
					const existingData = existingProfile[fieldType] || [];

					// Check if the ID already exists in the existing data
					const index = existingData.findIndex((entry) => entry.id === id);
					if (index !== -1) {
						// Update the existing entry
						existingData[index].url = file.path;
					} else {
						// Add a new entry
						existingData.push({
							id: id,  // The extracted number is used as the ID
							url: file.path,  // The file path is stored as the URL
						});
					}

					// Update the field in req.body with the merged data
					req.body[fieldType] = existingData;
				} else {
					// For other fields, add file paths directly
					req.body[file.fieldname] = req.body[file.fieldname] || [];
					req.body[file.fieldname].push(file.path);
				}
			});

			// Validate email format
			const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9]{2,6}$/;
			if (req.body.email && !emailRegex.test(req.body.email)) {
				return res.status(400).json("Invalid email format.");
			}

			// Handle experiences if provided in request body
			if (req.body.experiences) {
				const experiences =
					typeof req.body.experiences === "string"
						? JSON.parse(req.body.experiences)
						: req.body.experiences;

				// Process experience data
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

			// Update the user profile in the database
			const jobSeekerProfile = await User.findByIdAndUpdate(
				req.params.id,
				req.body,
				{ new: true }
			);

			if (!jobSeekerProfile) {
				return res.status(404).json("Profile not found.");
			}

			// Send successful response
			res.status(200).json({
				message: "Profile updated successfully!",
				profile: jobSeekerProfile,
			});
		} catch (error) {
			console.error(error.message);
			res.status(500).json(`Server error while updating profile. ${error.message}`);
		}
	});
};
