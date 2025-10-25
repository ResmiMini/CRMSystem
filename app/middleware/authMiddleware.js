
exports.protect = (req, res, next) => {
  // Simple placeholder auth check
  // Replace with JWT auth in production
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Not authorized' });
  next();
};
