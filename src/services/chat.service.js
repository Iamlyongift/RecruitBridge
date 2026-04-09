const Conversation = require("../models/conversation.model");
const Message = require("../models/message.model");

// Find or create a conversation between two users
const findOrCreateConversation = async (senderId, receiverId) => {
  let conversation = await Conversation.findOne({
    participants: { $size: 2, $all: [senderId, receiverId] },
  });

  if (!conversation) {
    conversation = new Conversation({ participants: [senderId, receiverId] });
    await conversation.save();
  }

  return conversation;
};

// Get all conversations for a user, with the last message in each
const fetchUserConversations = async (userId) => {
  const conversations = await Conversation.find({
    participants: userId,
  })
    .populate("participants", "name email")
    .sort({ updatedAt: -1 });

  // Attach the last message to each conversation
  const conversationsWithLastMessage = await Promise.all(
    conversations.map(async (conversation) => {
      const lastMessage = await Message.findOne({
        conversationId: conversation._id,
      })
        .sort({ createdAt: -1 })
        .select("text sender createdAt isRead");

      return {
        ...conversation.toObject(),
        lastMessage: lastMessage || null,
      };
    })
  );

  return conversationsWithLastMessage;
};

// Save a new message to the database
const saveMessage = async ({ conversationId, senderId, text }) => {
  const message = new Message({ conversationId, sender: senderId, text });
  await message.save();
  await message.populate("sender", "name email");
  return message;
};

// Get paginated messages for a conversation
const fetchMessages = async (conversationId, page = 1, limit = 50) => {
  const skip = (page - 1) * limit;

  const messages = await Message.find({ conversationId })
    .populate("sender", "name email")
    .sort({ createdAt: -1 }) // newest first for pagination
    .skip(skip)
    .limit(limit);

  const total = await Message.countDocuments({ conversationId });

  return {
    messages: messages.reverse(), // return in chronological order
    currentPage: page,
    totalPages: Math.ceil(total / limit),
    totalMessages: total,
  };
};

// Mark all messages in a conversation as read (for a specific user)
const markMessagesAsRead = async (conversationId, userId) => {
  await Message.updateMany(
    {
      conversationId,
      sender: { $ne: userId }, // only mark messages NOT sent by this user
      isRead: false,
    },
    { isRead: true }
  );
};

// Get count of unread messages for a user across all conversations
const getUnreadCount = async (userId) => {
  const conversations = await Conversation.find({ participants: userId });
  const conversationIds = conversations.map((c) => c._id);

  const count = await Message.countDocuments({
    conversationId: { $in: conversationIds },
    sender: { $ne: userId },
    isRead: false,
  });

  return count;
};

module.exports = {
  findOrCreateConversation,
  fetchUserConversations,
  saveMessage,
  fetchMessages,
  markMessagesAsRead,
  getUnreadCount,
};