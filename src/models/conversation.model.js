// models/Conversation.js
const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema({
  conversationId: { type: String, required: true, unique: true },
  recruiterId: { type: String, required: true },
  candidateId: { type: String, required: true },
  lastActivity: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Conversation", conversationSchema);
