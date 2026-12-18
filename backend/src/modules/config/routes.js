const express = require('express');
const { readConfig, writeConfig, updateSection } = require('../../services/configStore');
const { requireAuth } = require('../../middleware/auth');

const router = express.Router();

// GET /api/health
router.get('/health', (_req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() });
});

// GET /api/config (Public — consumed by shop landing page)
router.get('/config', (_req, res) => {
  res.json(readConfig());
});

// GET /api/admin/config (Protected — full config for admin portal)
router.get('/admin/config', requireAuth, (_req, res) => {
  res.json(readConfig());
});

// PUT /api/admin/config (Protected — update full config)
router.put('/admin/config', requireAuth, (req, res) => {
  try {
    const current = readConfig();
    const updated = { ...current, ...req.body };
    writeConfig(updated);
    res.json({ success: true, config: updated });
  } catch (_err) {
    res.status(500).json({ error: 'Failed to save configuration' });
  }
});

// PUT /api/admin/config/section (Protected — update specific section)
router.put('/admin/config/section', requireAuth, (req, res) => {
  const { section, data } = req.body || {};
  if (!section || data === undefined) {
    return res.status(400).json({ error: 'Field "section" and "data" are required' });
  }
  try {
    const updated = updateSection(section, data);
    res.json({ success: true, section, data: updated[section] });
  } catch (_err) {
    res.status(500).json({ error: 'Failed to update section' });
  }
});

module.exports = router;
