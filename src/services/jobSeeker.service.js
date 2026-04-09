const User = require("../models/user.model");
exports.getJObseekerById = async(id) => {
    try {
        return await User.findById(id).populate("createdBy", "name email");
    } catch (error) {
        console.error("Error fetching candidate by ID:", error);
        throw new Error('Failed to fetch candidate');
    }
};

exports.updateJobSeekerById = async(id, data) => {
    try {
        return await User.findByIdAndUpdate(id, data, { new: true });
    } catch (error) {
        console.error("Error updating Job seeker:", error);
        throw new Error('Failed to update Job seeker');
    }
};

exports.deleteJobSeekerById = async(id) => {
    try {
        return await User.findByIdAndDelete(id);
    } catch (error) {
        console.error("Error deleting Job seeker:", error);
        throw new Error('Failed to delete Job seeker');
    }
};

exports.getJobSeeker = async({ limit = 100, page = 1, status, searchTerm, jobId }) => {
    const filter = {};

    // Add status filter
    if (status) {
        filter.status = status;
    }

    // Add jobId filter
    if (jobId) {
        filter.jobId = jobId;
    }

    // Add searchTerm filter for names
    if (searchTerm) {
        const nameRegex = new RegExp(searchTerm, 'i');
        filter.$or = [
            { firstName: nameRegex },
            { lastName: nameRegex },
            { middleName: nameRegex },

        ];
    }

    try {
        const count = await User.countDocuments(filter);
        const totalPages = Math.ceil(count / limit);
        const candidates = await User.find(filter)
            .skip((page - 1) * limit)
            .limit(limit)
            .populate("createdBy", "name email");


        return { candidates, totalPages, page, count };
    } catch (error) {
        console.error("Error fetching Job seeker:", error);
        throw new Error('Failed to fetch Job seeker');
    }
};
exports.updateJobSeekerStatus = async(candidateId, status) => {
    try {
        const allowedStatuses = ['accepted', 'rejected', 'pending'];
        if (!allowedStatuses.includes(status)) {
            throw new Error('Invalid status value');
        }

        const updatedCandidate = await User.findByIdAndUpdate(
            candidateId, { status }, { new: true }
        );

        if (!updatedCandidate) throw new Error('Candidate not found');
        return updatedCandidate;
    } catch (error) {
        throw new Error('Failed to update Job seeker status: ' + error.message);
    }
};

exports.deleteRejectedJObseeker = async(userId) => {
    return await User.findOneAndDelete({ _id: userId, status: 'rejected' });
};

exports.rejectCandidate = async(userId, reason) => {
    const updatedJobseeker = await User.findByIdAndUpdate(
        userId, {
            status: 'rejected', // Mark the candidate as rejected
            $push: {
                rejectionReasons: {
                    reason,
                    timestamp: new Date(),
                },
            },
        }, { new: true }
    );

    if (!updatedJobseeker) {
        throw new Error('jobseeker not found');
    }

    return updatedJobseeker;
};


exports.expressInterest = async(userId, jobId) => {
    return await User.findByIdAndUpdate(
        userId, { jobId, status: 'interested' }, { new: true }
    );
};

exports.addMessage = async(id, messageData) => {
    const { message, sender } = messageData;

    // Validate sender role
    if (!['jobSeeker', 'recruiter'].includes(sender)) {
        throw new Error('Invalid sender');
    }

    // Update the candidate's chat history
    const updatedCandidate = await User.findByIdAndUpdate(
        id, { $push: { chatHistory: { message, sender, timestamp: new Date() } } }, { new: true }
    );

    // Handle case when user is not found
    if (!updatedCandidate) {
        throw new Error('User not found');
    }

    return updatedCandidate.chatHistory;
};