const chatService = require("../services/chat.service");

// POST /api/chat/conversations
const createConversation = async (req, res) => {
  const { receiverId } = req.body;
  const senderId = req.user.id;

  try {
    if (!receiverId) {
      return res.status(400).json({ error: "receiverId is required" });
    }

    if (senderId === receiverId) {
      return res
        .status(400)
        .json({ error: "You cannot start a conversation with yourself" });
    }

    const conversation = await chatService.findOrCreateConversation(
      senderId,
      receiverId
    );

    res.status(200).json({ success: true, data: conversation });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/chat/conversations
const getUserConversations = async (req, res) => {
  try {
    const conversations = await chatService.fetchUserConversations(
      req.user.id
    );

    res.status(200).json({ success: true, data: conversations });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/chat/messages
const sendMessage = async (req, res) => {
  const { conversationId, text } = req.body;
  const senderId = req.user.id;

  try {
    if (!conversationId || !text) {
      return res
        .status(400)
        .json({ error: "conversationId and text are required" });
    }

    const message = await chatService.saveMessage({
      conversationId,
      senderId,
      text,
    });

    // Emit to the conversation room via Socket.io
    if (req.io) {
      req.io.to(conversationId).emit("newMessage", message);
    }

    res.status(201).json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/chat/messages/:conversationId
const getMessages = async (req, res) => {
  const { conversationId } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;

  try {
    const result = await chatService.fetchMessages(
      conversationId,
      page,
      limit
    );

    res.status(200).json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/chat/messages/:conversationId/read
const markAsRead = async (req, res) => {
  try {
    await chatService.markMessagesAsRead(
      req.params.conversationId,
      req.user.id
    );

    res.status(200).json({ success: true, message: "Messages marked as read" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/chat/unread-count
const getUnreadCount = async (req, res) => {
  try {
    const count = await chatService.getUnreadCount(req.user.id);

    res.status(200).json({ success: true, unreadCount: count });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createConversation,
  getUserConversations,
  sendMessage,
  getMessages,
  markAsRead,
  getUnreadCount,
};