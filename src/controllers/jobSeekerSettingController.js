const User = require("../models/user.model");
const bcrypt = require("bcryptjs");

exports.editAccount = async (req, res) => {
	const userId = req.user.id;

	try {
		if (userId === req.params.id) {
			const { name, email, industry, bio } = req.body;

			const editedAccount = await User.findByIdAndUpdate(
				userId,
				{ name, email, industry, bio },
				{ new: true }
			);

			return res
				.status(200)
				.json({ message: "Account edited successfully", 
					name: editedAccount.name,
					email: editedAccount.email,
					industry: editedAccount.industry,
					bio: editedAccount.bio,
				  });
		} else {
			res.status(401).json("Unauthorized to edit account");
		}
	} catch (error) {
		return res.status(500).json({ message: error.message });
	}
};


exports.updateEmailNotification = async (req, res) => {
	const userId = req.user.id;

	try {
		if (userId === req.params.id) {
			const { emailNotification } = req.body;

			if (typeof emailNotification !== "boolean") {
				return res
					.status(400)
					.json({ message: "Notifications should be a boolean value." });
			}

			const updatedUser = await User.findByIdAndUpdate(
				userId,
				{ emailNotification },
				{ new: true }
			);

			if (!updatedUser) {
				return res.status(404).json({ message: "User not found." });
			}

			return res.status(200).json({
				message: "Email Notification settings updated successfully.",
				emailNotification: updatedUser.emailNotification,
			});
		} else {
			res.status(401).json("Unauthorized");
		}
	} catch (error) {
		console.error(error);
		return res
			.status(500)
			.json({ message: "Server error while updating notification settings." });
	}
};

exports.updateInAppNotification = async (req, res) => {
	const userId = req.user.id;

	try {
		if (userId === req.params.id) {
			const { inAppNotification } = req.body;

			if (typeof inAppNotification !== "boolean") {
				return res
					.status(400)
					.json({ message: "Notifications should be a boolean value." });
			}

			const updatedUser = await User.findByIdAndUpdate(
				userId,
				{ inAppNotification },
				{ new: true }
			);

			if (!updatedUser) {
				return res.status(404).json({ message: "User not found." });
			}

			return res.status(200).json({
				message: "In App Notification settings updated successfully.",
				inAppNotification: updatedUser.inAppNotification,
			});
		} else {
			res.status(401).json("Unauthorized");
		}
	} catch (error) {
		console.error(error);
		return res
			.status(500)
			.json({ message: "Server error while updating notification settings." });
	}
};

exports.changePassword = async (req, res) => {
	const userId = req.user.id;

	try {
		if (userId === req.params.id) {
			const { password } = req.body;

			const salt = await bcrypt.genSalt(10);
			const hashedPassword = await bcrypt.hash(password, salt);

			const updatedUser = await User.findByIdAndUpdate(
				userId,
				{ password: hashedPassword },
				{ new: true }
			);

			if (!updatedUser) {
				return res.status(404).json({ message: "User not found." });
			}

			return res.status(200).json({
				message: "Password updated successfully.",
				password: updatedUser.password,
			});
		} else {
			res.status(401).json("Unauthorized");
		}
	} catch (error) {
		return res
			.status(500)
			.json({ message: error.message });
	}
};

exports.changeEmail = async (req, res) =>{
    const userId = req.user.id;

	try {
		if (userId === req.params.id) {
			const { email } = req.body;

			const updatedUser = await User.findByIdAndUpdate(
				userId,
				{ email },
				{ new: true }
			);

			if (!updatedUser) {
				return res.status(404).json({ message: "User not found." });
			}

			return res.status(200).json({
				message: "Email updated successfully.",
				email: updatedUser.email,
			});
		} else {
			res.status(401).json("Unauthorized");
		}
	} catch (error) {
		return res
			.status(500)
			.json({ message: error.message });
	}
}
