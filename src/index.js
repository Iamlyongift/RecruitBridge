require("dotenv").config();

const express = require("express");
const connectDB = require("./configs/db");
const swaggerUI = require("swagger-ui-express");
const swaggerDocs = require("./docs/swaggerOptions");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const session = require("express-session");
const passport = require("passport");
const crypto = require("crypto"); 

const http = require("http");
const { Server } = require("socket.io");
const Message = require("./models/message.model");

// Import Routes
const authRoutes = require("./routes/auth.routes");
const sourceTalentRoutes = require("./routes/sourceTalent.routes");
const subscriptionRoutes = require("./routes/subscription.routes");
const jobSeekerProfileRoutes = require("./routes/jobSeekerProfile.routes");
const profileRoutes = require("./routes/profile.routes");
const settingsRoutes = require("./routes/jobSeekerSettingsRoutes");
const jobSeekerDashboardRoutes = require("./routes/jobSeekerDashboardRoutes");
const jobseekerRoutes = require("./routes/jobSeeker.routes");
 const chatRoute = require("./routes/chat.routes");
const shortlistRoutes = require("./routes/shortList.route");
const errorHandler = require("./middleware/error.middleware");

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

// Connect to MongoDB
connectDB();


// Initialize WebSocket
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

app.set("io", io);

const generateConversationId = (recruiterId, candidateId) => {
  return [recruiterId, candidateId].sort().join("-");
};

io.on("connection", (socket) => {
  console.log(`✅ New socket connected: ${socket.id}`);

  // Catch-all logger
  socket.onAny((event, ...args) => {
    console.log(`📨 Event received: ${event}`, args);
  });

  socket.on("joinRoom", ({ currRecruiterId, candidateId }) => {
    const conversationId = generateConversationId(currRecruiterId, candidateId);
    socket.join(conversationId);
    console.log(`👥 Socket ${socket.id} joined room: ${conversationId}`);
  });

  socket.on("sendMessage", async (data, callback) => {
    const message = {
      senderId: data.senderId,
      receiverId: data.receiverId,
      text: data.text,
      createdAt: new Date(),
    };

    console.log(
      `📤 Message from ${message.senderId} to ${message.receiverId}: ${message.text}`
    );
    console.log(`📦 Emitting to room: ${data.conversationId}`);
    console.log("🔎 Socket rooms:", Array.from(socket.rooms));

    io.to(data.conversationId).emit("receiveMessage", message);

    if (callback) {
      callback("Delivered");
    }
  });

  // On the server, modify the getConversationHistory handler
  socket.on("getConversationHistory", async (conversationId, callback) => {
    try {
      console.log(`Fetching history for conversation: ${conversationId}`);

      // Fetch messages from database - update this query to find your specific messages
      const messages = await Message.find({
        conversationId: conversationId,
      }).sort({ createdAt: 1 });

      console.log(
        `Found ${messages.length} messages for conversation ${conversationId}`
      );
      callback(messages);
    } catch (error) {
      console.error("Error fetching conversation history:", error);
      callback([]);
    }
  });

  socket.on("disconnect", () => {
    console.log(`❌ Socket disconnected: ${socket.id}`);
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/source-talent", sourceTalentRoutes);
app.use("/api/subscription", subscriptionRoutes);
app.use("/api/candidate", jobseekerRoutes);
app.use("/api/job-seeker-profile", jobSeekerProfileRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/dashboard", jobSeekerDashboardRoutes);
 app.use("/api/chat", chatRoute);
app.use("/api/shortlist", shortlistRoutes);

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocs));

// OAuth - Google
app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.json({ message: "Authentication successful", user: req.user });
  }
);

// OAuth - LinkedIn
app.get("/auth/linkedin", (req, res, next) => {
  req.session.linkedinState = crypto.randomBytes(16).toString("hex");
  passport.authenticate("linkedin", { state: req.session.linkedinState })(
    req,
    res,
    next
  );
});

app.get("/auth/linkedin/callback", (req, res, next) => {
  passport.authenticate("linkedin", (err, user, info) => {
    if (err || !user) {
      console.error("LinkedIn Auth Error:", err || info);
      return res.redirect(
        "http://localhost:3000/signin?error=" + (err?.message || "no_user")
      );
    }
    req.login(user, (loginErr) => {
      if (loginErr) {
        console.error("Login Error:", loginErr);
        return res.redirect("http://localhost:3000/signin?error=login_failed");
      }
      return res.redirect("http://localhost:3000/dashboard");
    });
  })(req, res, next);
});

// Logout
app.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("/");
  });
});

// Default Route
app.get("/", (req, res) => {
  res.send("Welcome to the RecruitBridge API");
});

// Error Handler
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
