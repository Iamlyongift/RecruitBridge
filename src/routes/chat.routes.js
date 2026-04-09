const express = require("express");
const router = express.Router();
const {
  createConversation,
  getUserConversations,
  sendMessage,
  getMessages,
  markAsRead,
  getUnreadCount,
} = require("../controllers/chat.controller");

const { authMiddleware } = require("../middleware/auth.middleware");

// Attach Socket.io instance to every request on this router
router.use((req, res, next) => {
  req.io = req.app.get("io");
  next();
});

// Conversation routes
router.post("/conversations", authMiddleware, createConversation);
router.get("/conversations", authMiddleware, getUserConversations);

// Message routes
router.post("/messages", authMiddleware, sendMessage);
router.get("/messages/:conversationId", authMiddleware, getMessages);
router.put("/messages/:conversationId/read", authMiddleware, markAsRead);

// Unread count
router.get("/unread-count", authMiddleware, getUnreadCount);

module.exports = router;