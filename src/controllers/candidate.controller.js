// const chatService = require("../services/chat.service");

exports.createConversation = async (req, res) => {
  try {
    const { candidateId, recruiterId, jobId } = req.body;

    if (!candidateId || !recruiterId) {
      return res
        .status(400)
        .json({ message: "candidateId and recruiterId are required" });
    }

    // Check if a conversation already exists
    const existingConversation = await chatService.findExistingConversation(
      candidateId,
      recruiterId,
      jobId
    );

    if (existingConversation) {
      return res.status(200).json({
        message: "Conversation already exists",
        conversation: existingConversation,
      });
    }

    const newConversation = await chatService.createConversation({
      candidateId,
      recruiterId,
      jobId,
    });

    res.status(201).json({
      message: "Conversation created successfully",
      conversation: newConversation,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getConversationById = async (req, res) => {
  try {
    const { id } = req.params;
    const conversation = await chatService.getConversationById(id);

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    res.status(200).json(conversation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getConversationsByCandidate = async (req, res) => {
  try {
    const { candidateId } = req.params;
    const { limit, page } = req.query;

    const result = await chatService.getConversationsByCandidate(
      candidateId,
      parseInt(limit) || 100,
      parseInt(page) || 1
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getConversationsByRecruiter = async (req, res) => {
  try {
    const { recruiterId } = req.params;
    const { limit, page } = req.query;

    const result = await chatService.getConversationsByRecruiter(
      recruiterId,
      parseInt(limit) || 100,
      parseInt(page) || 1
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { senderId, content, senderType, attachments } = req.body;

    if (!conversationId) {
      return res.status(400).json({ message: "conversationId is required" });
    }

    if (!senderId || !content || !senderType) {
      return res
        .status(400)
        .json({ message: "senderId, content, and senderType are required" });
    }

    // Check if conversation exists
    const conversation = await chatService.getConversationById(conversationId);
    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    const message = await chatService.sendMessage({
      conversationId,
      senderId,
      content,
      senderType,
      attachments,
    });

    res.status(201).json({
      message: "Message sent successfully",
      data: message,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getMessagesByConversation = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { page, limit } = req.query;

    const result = await chatService.getMessagesByConversation(
      conversationId,
      parseInt(page) || 1,
      parseInt(limit) || 50
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.markMessagesAsRead = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { userId, userType } = req.body;

    if (!userId || !userType) {
      return res.status(400).json({
        message: "userId and userType are required",
      });
    }

    await chatService.markMessagesAsRead(conversationId, userId, userType);

    res.status(200).json({
      message: "Messages marked as read successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUnreadMessageCount = async (req, res) => {
  try {
    const { userId, userType } = req.query;

    if (!userId || !userType) {
      return res.status(400).json({
        message: "userId and userType are required",
      });
    }

    const count = await chatService.getUnreadMessageCount(userId, userType);

    res.status(200).json({
      unreadCount: count,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteConversation = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedConversation = await chatService.deleteConversation(id);

    if (!deletedConversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    res.status(200).json({
      message: "Conversation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchConversations = async (req, res) => {
  try {
    const { userId, userType, searchTerm } = req.query;
    const { limit, page } = req.query;

    if (!userId || !userType) {
      return res.status(400).json({
        message: "userId and userType are required",
      });
    }

    const result = await chatService.searchConversations(
      userId,
      userType,
      searchTerm,
      parseInt(limit) || 100,
      parseInt(page) || 1
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
