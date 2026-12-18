const express = require('express');
const jwt = require('jsonwebtoken');
const { ADMIN_USERNAME, ADMIN_PASSWORD, JWT_SECRET } = require('../../config/env');
const { requireAuth } = require('../../middleware/auth');
const { createRateLimiter } = require('../../middleware/rateLimiter');

const router = express.Router();
const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts. Please wait 15 minutes before trying again.',
});

// POST /api/admin/login
router.post('/login', loginLimiter, (req, res) => {
  const { username, password } = req.body || {};

  if (!ADMIN_PASSWORD || ADMIN_PASSWORD === 'change_this_password_123' || ADMIN_PASSWORD === 'replace-with-a-private-password') {
    return res.status(503).json({ error: 'Admin login is not configured. Set a private ADMIN_PASSWORD in backend/.env and restart the backend.' });
  }

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const token = jwt.sign(
      { username, role: 'admin' },
      JWT_SECRET,
      { expiresIn: '8h' }
    );
    return res.json({ token, message: 'Login successful' });
  }

  return res.status(401).json({ error: 'Invalid username or password' });
});

// GET /api/admin/verify
router.get('/verify', requireAuth, (req, res) => {
  res.json({ valid: true, admin: req.admin });
});

module.exports = router;
