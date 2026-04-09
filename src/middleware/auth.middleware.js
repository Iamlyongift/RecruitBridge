const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const extractToken = require("../utils/functions/extractTokenData");
const { getItemOwnerId } = require("../helpers/itemHelpers");

// Authentication middleware
const authMiddleware = async (req, res, next) => {
  const token = extractToken(req.headers.authorization);

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log({ decoded });

    req.user = await User.findById(decoded.id).select("-password");
    next();
  } catch (error) {
    console.log({ error });

    res.status(401).json({ message: "Not authorized, token expired" });
  }
};

// Role-based authorization middleware
const authorizeRole = (role) => (req, res, next) => {
  if (req.user && req.user.role === role) {
    return next();
  }
  return res
    .status(403)
    .json({ message: "Forbidden: You don't have the required role" });
};

const checkAdminOrOwner = async (req, res, next) => {
  try {
    if (req.user && req.user.role === "admin") {
      return next();
    }

    const itemOwnerId = await getItemOwnerId(req.params.id);

    if (req.user && req.user.id === itemOwnerId.toString()) {
      return next();
    }

    return res.status(403).json({
      message: "Forbidden: You are not authorized to perform this operation",
    });
  } catch (error) {
    console.error({ error });

    res.status(500).json({ message: error.message });
  }
};

module.exports = { authMiddleware, authorizeRole, checkAdminOrOwner };
