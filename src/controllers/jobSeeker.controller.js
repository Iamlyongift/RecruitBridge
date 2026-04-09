const jobSeekerService = require('../services/jobSeeker.service');

exports.getJobSeekerById = async(req, res) => {
    try {
        const { id } = req.params;
        const candidate = await jobSeekerService.getJObseekerById(id);
        if (!candidate) {
            return res.status(404).json({ message: 'Job seeker not found' });
        }
        res.status(200).json(candidate);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateJobSeekerById = async(req, res) => {
    try {
        const { id } = req.params;
        const updatedCandidate = await jobSeekerService.updateJobSeekerById(id, req.body);
        if (!updatedCandidate) {
            return res.status(404).json({ message: 'Job seeker not found' });
        }
        res.status(200).json({
            message: 'Job seeker updated successfully',
            candidate: updatedCandidate,
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteJobSeekerById = async(req, res) => {
    try {
        const { id } = req.params;
        const deletedCandidate = await jobSeekerService.deleteJobSeekerById(id);
        if (!deletedCandidate) {
            return res.status(404).json({ message: 'Job seeker not found' });
        }
        res.status(200).json({ message: 'Job seeker deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getJobSeeker = async(req, res) => {
    try {
        const { limit, page, status, searchTerm, jobId } = req.query;
        const candidates = await jobSeekerService.getJobSeeker({
            limit: parseInt(limit) || 100,
            page: parseInt(page) || 1,
            status,
            searchTerm,
            jobId,
        });

        res.status(200).json(candidates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateJobSeekerStatus = async(req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ message: 'Status is required' });
        }

        const updatedCandidate = await jobSeekerService.updateJobSeekerStatus(id, status);

        res.status(200).json({
            message: `Job seeker status updated to '${status}' successfully`,
            candidate: updatedCandidate,
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteRejectedJobSeeker = async(req, res) => {
    const { candidateId } = req.params;
    try {
        const candidate = await jobSeekerService.deleteRejectedJObseeker(candidateId);
        if (candidate) {
            res.json({ message: 'Job seeker rejected and deleted successfully.' });
        } else {
            res.status(404).json({ message: 'Candidate not found.' });
        }
    } catch (error) {
        console.error("Error deleting Job seeker:", error);
        res.status(500).json({ message: 'Server error. Could not delete candidate.' });
    }
};

exports.expressInterest = async(req, res) => {
    const { candidateId, jobId } = req.body;
    try {
        const candidate = await jobSeekerService.expressInterest(candidateId, jobId);
        if (candidate) {
            res.json({ message: 'Interest expressed successfully.', candidate });
        } else {
            res.status(404).json({ message: 'Job seeker not found.' });
        }
    } catch (error) {
        console.error("Error expressing interest:", error);
        res.status(500).json({ message: 'Server error. Could not express interest.' });
    }
};
// const chatService = require('../services/chatService');

exports.addMessage = async(req, res) => {
    const { id } = req.params;
    const { message, sender } = req.body;

    try {
        // Validate request payload
        if (!message || !sender) {
            return res.status(400).json({ message: 'Message and sender are required' });
        }

        // Call the service to handle the logic
        const updatedChatHistory = await jobSeekerService.addMessage(id, { message, sender });

        // Respond with the updated chat history
        res.status(200).json({
            message: 'Message added successfully',
            chatHistory: updatedChatHistory,
        });
    } catch (error) {
        if (error.message === 'Invalid sender') {
            return res.status(400).json({ message: error.message });
        }
        if (error.message === 'JobSeeker not found') {
            return res.status(404).json({ message: error.message });
        }
        console.error('Error adding message:', error);
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

exports.rejectJobSeeker = async(req, res) => {
    const { id } = req.params;
    const { reason } = req.body;

    if (!reason) {
        return res.status(400).json({ message: 'Rejection reason is required' });
    }

    try {
        // Call the service to handle the logic
        const updatedJobSeeker = await jobSeekerService.rejectCandidate(id, reason);

        res.status(200).json({
            message: 'JobSeeker rejected successfully',
            candidate: updatedJobSeeker,
        });
    } catch (error) {
        if (error.message === 'JobSeeker not found') {
            return res.status(404).json({ message: error.message });
        }

        console.error('Error rejecting JobSeeker:', error);
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};