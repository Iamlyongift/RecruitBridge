const Conversation = require('../models/conversation.model');
const Message = require('../models/message.model');
const candidateService = require('./candidate.service');

exports.createConversation = async (data) => {
    try {
        // Validate candidate exists
        const candidate = await candidateService.getCandidateById(data.candidateId);
        if (!candidate) {
            throw new Error('Candidate not found');
        }
        
        // Check if conversation already exists between these parties
        const existingConversation = await Conversation.findOne({
            candidateId: data.candidateId,
            recruiterId: data.recruiterId,
            jobId: data.jobId || { $exists: false }
        });
        
        if (existingConversation) {
            return existingConversation;
        }
        
        // Create new conversation
        const newConversation = new Conversation({
            candidateId: data.candidateId,
            recruiterId: data.recruiterId,
            jobId: data.jobId,
            lastMessageAt: new Date()
        });
        
        return await newConversation.save();
    } catch (error) {
        console.error("Error creating conversation:", error);
        throw new Error('Failed to create conversation');
    }
};

exports.getConversationById = async (id) => {
    try {
        return await Conversation.findById(id)
            .populate('candidateId', 'firstName lastName email')
            .populate('recruiterId', 'name email')
            .populate('jobId', 'title company');
    } catch (error) {
        console.error("Error fetching conversation by ID:", error);
        throw new Error('Failed to fetch conversation');
    }
};

exports.getConversationsByCandidate = async (candidateId, limit = 100, page = 1) => {
    try {
        const count = await Conversation.countDocuments({ candidateId });
        const totalPages = Math.ceil(count / limit);
        
        const conversations = await Conversation.find({ candidateId })
            .sort({ lastMessageAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .populate('recruiterId', 'name email')
            .populate('jobId', 'title company');
            
        return { conversations, totalPages, page, count };
    } catch (error) {
        console.error("Error fetching conversations by candidate:", error);
        throw new Error('Failed to fetch conversations');
    }
};

exports.getConversationsByRecruiter = async (recruiterId, limit = 100, page = 1) => {
    try {
        const count = await Conversation.countDocuments({ recruiterId });
        const totalPages = Math.ceil(count / limit);
        
        const conversations = await Conversation.find({ recruiterId })
            .sort({ lastMessageAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .populate('candidateId', 'firstName lastName email')
            .populate('jobId', 'title company');
            
        return { conversations, totalPages, page, count };
    } catch (error) {
        console.error("Error fetching conversations by recruiter:", error);
        throw new Error('Failed to fetch conversations');
    }
};

exports.sendMessage = async (data) => {
    try {
        // Validate conversation exists
        const conversation = await Conversation.findById(data.conversationId);
        if (!conversation) {
            throw new Error('Conversation not found');
        }
        
        // Create new message
        const newMessage = new Message({
            conversationId: data.conversationId,
            senderId: data.senderId,
            content: data.content,
            senderType: data.senderType,
            readBy: [{
                userId: data.senderId,
                userType: data.senderType,
                readAt: new Date()
            }],
            attachments: data.attachments || []
        });
        
        const savedMessage = await newMessage.save();
        
        // Update conversation last message time
        await Conversation.findByIdAndUpdate(
            data.conversationId,
            { lastMessageAt: new Date() },
            { new: true }
        );
        
        return savedMessage;
    } catch (error) {
        console.error("Error sending message:", error);
        throw new Error('Failed to send message');
    }
};

exports.getMessagesByConversation = async (conversationId, page = 1, limit = 50) => {
    try {
        const count = await Message.countDocuments({ conversationId });
        const totalPages = Math.ceil(count / limit);
        
        const messages = await Message.find({ conversationId })
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);
            
        return { 
            messages: messages.reverse(), // Return in chronological order
            totalPages, 
            page, 
            count 
        };
    } catch (error) {
        console.error("Error fetching messages:", error);
        throw new Error('Failed to fetch messages');
    }
};

exports.markMessagesAsRead = async (conversationId, userId, userType) => {
    try {
        // Find all unread messages in the conversation sent by the other user type
        const otherUserType = userType === 'candidate' ? 'recruiter' : 'candidate';
        
        // Find messages that don't have this user in readBy
        const unreadMessages = await Message.find({
            conversationId,
            senderType: otherUserType,
            "readBy.userId": { $ne: userId }
        });
        
        // Update each message to mark as read
        const updatePromises = unreadMessages.map(message => {
            return Message.findByIdAndUpdate(
                message._id,
                { 
                    $push: { 
                        readBy: {
                            userId,
                            userType,
                            readAt: new Date()
                        } 
                    } 
                },
                { new: true }
            );
        });
        
        await Promise.all(updatePromises);
        return true;
    } catch (error) {
        console.error("Error marking messages as read:", error);
        throw new Error('Failed to mark messages as read');
    }
};

exports.getUnreadMessageCount = async (userId, userType) => {
    try {
        // Find all conversations where the user is involved
        const field = userType === 'candidate' ? 'candidateId' : 'recruiterId';
        const conversations = await Conversation.find({ [field]: userId });
        
        const conversationIds = conversations.map(c => c._id);
        
        // Count unread messages
        const otherUserType = userType === 'candidate' ? 'recruiter' : 'candidate';
        
        const count = await Message.countDocuments({
            conversationId: { $in: conversationIds },
            senderType: otherUserType,
            "readBy.userId": { $ne: userId }
        });
        
        return count;
    } catch (error) {
        console.error("Error counting unread messages:", error);
        throw new Error('Failed to count unread messages');
    }
};

exports.deleteConversation = async (id) => {
    try {
        // Delete associated messages first
        await Message.deleteMany({ conversationId: id });
        
        // Then delete the conversation
        return await Conversation.findByIdAndDelete(id);
    } catch (error) {
        console.error("Error deleting conversation:", error);
        throw new Error('Failed to delete conversation');
    }
};

exports.searchConversations = async (userId, userType, searchTerm, limit = 100, page = 1) => {
    try {
        const field = userType === 'candidate' ? 'candidateId' : 'recruiterId';
        
        // Start with base filter by userId
        const filter = { [field]: userId };
        
        // If there's a search term, we need to find conversations where the other party matches
        if (searchTerm) {
            // We need to use lookups to search the related collections
            const otherPartyField = userType === 'candidate' ? 'recruiterId' : 'candidateId';
            const nameRegex = new RegExp(searchTerm, 'i');
            
            // This is a simplified approach - in a real app you'd use aggregation
            // to properly search related collections
            const result = await Conversation.aggregate([
                { $match: filter },
                {
                    $lookup: {
                        from: userType === 'candidate' ? 'users' : 'candidates',
                        localField: otherPartyField,
                        foreignField: '_id',
                        as: 'otherParty'
                    }
                },
                { 
                    $match: {
                        $or: [
                            { 'otherParty.name': nameRegex },
                            { 'otherParty.firstName': nameRegex },
                            { 'otherParty.lastName': nameRegex },
                            { 'otherParty.email': nameRegex }
                        ]
                    } 
                },
                { $skip: (page - 1) * limit },
                { $limit: limit }
            ]);
            
            const count = result.length;
            const totalPages = Math.ceil(count / limit);
            
            return { conversations: result, totalPages, page, count };
        }
        
        // If no search term, just return conversations for this user
        const count = await Conversation.countDocuments(filter);
        const totalPages = Math.ceil(count / limit);
        
        const conversations = await Conversation.find(filter)
            .sort({ lastMessageAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .populate(userType === 'candidate' ? 'recruiterId' : 'candidateId')
            .populate('jobId');
            
        return { conversations, totalPages, page, count };
    } catch (error) {
        console.error("Error searching conversations:", error);
        throw new Error('Failed to search conversations');
    }
};