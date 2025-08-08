const jwt = require("jsonwebtoken");

function authMiddleware(requiredRole) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Missing Authorization header" });

    const token = authHeader.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (err) return res.status(403).json({ message: "Invalid/expired token" });
      if (requiredRole && user.role !== requiredRole) return res.status(403).json({ message: "Forbidden - insufficient role" });
      req.user = user;
      next();
    });
  };
}

module.exports = authMiddleware;
