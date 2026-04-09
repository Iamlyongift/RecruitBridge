const upload = require("../config/multer");
const User = require("../models/user.model");

exports.updateJobSeekerProfile = async (req, res) => {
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
			files.forEach((file) => {
				console.log(file.fieldname);
				req.body[file.fieldname] = file.path; // Attach file paths to req.body
			});

			// Validate email and phone number formats
			const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9]{2,6}$/;

			if (req.body.email && !emailRegex.test(req.body.email)) {
				return res.status(400).json("Invalid email format.");
			}

			// Parse and handle experiences array or object
			if (req.body.experiences) {
				const experiences =
					typeof req.body.experiences === "string"
						? JSON.parse(req.body.experiences)
						: req.body.experiences;

				// If experiences is an array, handle each object
				if (Array.isArray(experiences)) {
					req.body.experiences = experiences.map((exp) => {
						if (exp.isCurrentRole) {
							exp.endDate = "present";
						}
						return exp;
					});
				} else if (experiences.isCurrentRole) {
					// If it's a single object
					experiences.endDate = "present";
				}

				req.body.experiences = experiences;
			}

			// Update user profile in the database
			const jobSeekerProfile = await User.findByIdAndUpdate(
				req.params.id,
				req.body,
				{ new: true }
			);

			if (!jobSeekerProfile) {
				return res.status(404).json("Profile not found.");
			}

			res.status(200).json({
				message: "Profile updated successfully!",
				profile: jobSeekerProfile,
			});
		} catch (error) {
			console.error(error.message);
			res
				.status(500)
				.json(`Server error while updating profile. ${error.message}`);
		}
	});
};
