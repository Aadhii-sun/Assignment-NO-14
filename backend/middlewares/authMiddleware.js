// middleware/auth.js
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'adhi@123';

function auth(req, res, next) {
  // Prefer httpOnly cookie token when present
  const cookieToken = req.cookies?.token;

  // Fallback to Authorization header: "Bearer <token>"
  const authHeader = req.headers.authorization;
  let token = cookieToken;
  if (!token && authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, email }
    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ message: 'Token is not valid' });
  }
}

module.exports = auth;