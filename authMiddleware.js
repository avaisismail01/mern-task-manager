const jwt = require("jsonwebtoken");

// Verifies the "Authorization: Bearer <token>" header and attaches the user id to req.user
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ success: false, msg: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return res.status(401).json({ success: false, msg: "Invalid or expired token. Please log in again." });
  }
};

module.exports = { verifyToken };
