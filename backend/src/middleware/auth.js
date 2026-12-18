const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: missing authorization token' });
  }

  const token = authHeader.split(' ')[1];
  if (!token || token.split('.').length !== 3) {
    return res.status(401).json({ error: 'Invalid authorization token format' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      algorithms: ['HS256'],
      issuer: undefined,
    });

    if (!decoded || !decoded.username || decoded.role !== 'admin') {
      return res.status(401).json({ error: 'Invalid admin token payload' });
    }

    req.admin = decoded;
    next();
  } catch (_err) {
    return res.status(401).json({ error: 'Invalid or expired authorization token' });
  }
}

module.exports = {
  requireAuth,
};
