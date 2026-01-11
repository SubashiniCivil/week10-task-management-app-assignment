const jwt = require("jsonwebtoken");

// Protect routes (JWT validation)
const protect = (req, res, next) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      const token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = decoded;
      next();
    } catch (error) {
      res.status(401);
      return next(new Error("Token is invalid or expired"));
    }
  } else {
    res.status(401);
    return next(new Error("Not authorized, no token"));
  }
};

// Admin-only access
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403);
    return next(new Error("Admin access only"));
  }
};

module.exports = { protect, adminOnly };
