const User = require("../models/user.model");

const moment = require("moment");

exports.jobMatchesCount = async (req, res) => {
	const { email } = req.user;
	try {
		const user = await User.findOne({ email }).select("jobMatches").exec();

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		const jobMatchesCount = user.jobMatches.length;

		res.status(200).json({
			message: "Total job matches retrieved",
			jobMatchesCount,
		});
	} catch (error) {
		res.status(500).json({
			message: "Error fetching total job matches",
			error: error.message,
		});
	}
};

exports.updatedJobMatchesCount = async (req, res) => {
	const { email } = req.user;
	try {
		// Retrieve job matches for the candidate
		const user = await User.findOne({ email }).select("jobMatches").exec();

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		// Total job matches count
		const jobMatchesCount = user.jobMatches.length;

		const updatedJobMatchesCount = user.jobMatches.filter(
			(match) => match.updatedAt
		).length;

		// Calculate percentage of updated job matches
		const updatedJobMatchesPercentage =
			jobMatchesCount > 0
				? ((updatedJobMatchesCount / jobMatchesCount) * 100).toFixed(2)
				: 0;

		res.status(200).json({
			message: "Updated job matches retrieved",
			data: {
				updatedJobMatchesCount,
				updatedJobMatchesPercentage,
			},
		});
	} catch (error) {
		res.status(500).json({
			message: "Error fetching job updated matches count",
			error: error.message,
		});
	}
};

exports.jobMatchesAnalytics = async (req, res) => {
	const { email } = req.user;

	try {
		const user = await User.findOne({ email })
			.select("jobMatches")
			.populate("jobMatches.jobId")
			.exec();

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		// Group job matches by month-to-month range
		const monthlyJobMatches = user.jobMatches.reduce((acc, match) => {
			const date = moment(match.updatedAt);
			const startOfMonth = date.clone().startOf("month").format("MMMM YYYY");
			const endOfMonth = date
				.clone()
				.add(1, "month")
				.startOf("month")
				.format("MMMM YYYY");

			const range = `${startOfMonth} - ${endOfMonth}`;

			// Initialize the range if not already
			if (!acc[range]) {
				acc[range] = {
					total: 0,
					rejected: 0,
					shortlisted: 0,
					updated: 0,
				};
			}

			// Increment totals based on the match data
			acc[range].total += 1;
			if (match.status === "rejected") acc[range].rejected += 1;
			if (match.status === "shortlisted") acc[range].shortlisted += 1;

			// Increment updated count (assuming any match is an update)
			acc[range].updated += 1;

			return acc;
		}, {});

		// Prepare the response data by formatting the monthly stats
		const formattedMonthlyJobMatches = {};

		for (const range in monthlyJobMatches) {
			const monthData = monthlyJobMatches[range];

			// Calculate percentages for rejected and shortlisted
			const rejectedPercentage =
				monthData.total > 0
					? ((monthData.rejected / monthData.total) * 100).toFixed(2)
					: 0;
			const shortlistedPercentage =
				monthData.total > 0
					? ((monthData.shortlisted / monthData.total) * 100).toFixed(2)
					: 0;

			// Store formatted monthly data and percentages
			formattedMonthlyJobMatches[range] = {
				totalJobMatches: monthData.total,
				rejectedJobMatches: monthData.rejected,
				shortlistedJobMatches: monthData.shortlisted,
				rejectedPercentage,
				shortlistedPercentage,
				updatedJobMatches: monthData.updated,
			};
		}

		res.status(200).json({
			message: "Job matches analytics retrieved",
			data: {
				monthlyJobMatches: formattedMonthlyJobMatches,
			},
		});
	} catch (error) {
		res.status(500).json({
			message: "Error fetching job matches analytics",
			error: error.message,
		});
	}
};

exports.rejectedJobMatchesCount = async (req, res) => {
	const { email } = req.user;
	try {
		const user = await User.findOne({ email }).select("jobMatches").exec();

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		const totalJobMatches = user.jobMatches.length;

		// Filter for rejected matches
		const rejectedJobMatchesCount = user.jobMatches.filter(
			(match) => match.status === "rejected"
		).length;

		const rejectedPercentage =
			totalJobMatches > 0
				? ((rejectedJobMatchesCount / totalJobMatches) * 100).toFixed(2)
				: 0;

		res.status(200).json({
			message: "Rejected job matches retrieved",
			rejectedJobMatchesCount,
			rejectedPercentage,
		});
	} catch (error) {
		res.status(500).json({
			message: "Error fetching rejected job matches",
			error: error.message,
		});
	}
};

exports.shortlistedJobMatchesCount = async (req, res) => {
	const { email } = req.user;
	try {
		const user = await User.findOne({ email }).select("jobMatches").exec();

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		const totalJobMatches = user.jobMatches.length;

		// Filter for shortlisted matches
		const shortlistedJobMatchesCount = user.jobMatches.filter(
			(match) => match.status === "shortlisted"
		).length;

		const shortlistedPercentage =
			totalJobMatches > 0
				? ((shortlistedJobMatchesCount / totalJobMatches) * 100).toFixed(2)
				: 0;

		res.status(200).json({
			message: "Shortlisted job matches retrieved",
			shortlistedJobMatchesCount,
			shortlistedPercentage,
		});
	} catch (error) {
		res.status(500).json({
			message: "Error fetching shortlisted job matches",
			error: error.message,
		});
	}
};

exports.jobMatches = async (req, res) => {
	const { email } = req.user;

	try {
		const user = await User.findOne({ email }).populate("jobMatches.jobId");

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		const jobMatches = user.jobMatches.map((match) => ({
			jobTitle: match.jobId?.jobTitle || "Unknown",
			status: match.status,
			updatedAt: match.updatedAt,
		}));

		res.status(200).json({
			message: "Job matches retrieved",
			data: jobMatches,
		});
	} catch (error) {
		res
			.status(500)
			.json({ message: "Error fetching job matches", error: error.message });
	}
};
