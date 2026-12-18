const express = require('express');
const { readConfig, writeConfig } = require('../../services/configStore');
const { requireAuth } = require('../../middleware/auth');

const router = express.Router();

// POST /api/admin/testimonials — Add customer review
router.post('/testimonials', requireAuth, (req, res) => {
  const { quote, name, location } = req.body || {};
  if (!quote || !name) {
    return res.status(400).json({ error: 'Quote and author name are required' });
  }

  const config = readConfig();
  if (!Array.isArray(config.testimonials)) {
    config.testimonials = [];
  }

  const review = {
    quote: String(quote).trim(),
    name: String(name).trim(),
    location: location ? String(location).trim() : '',
  };

  config.testimonials.push(review);
  writeConfig(config);
  res.status(201).json({ success: true, testimonials: config.testimonials });
});

// PUT /api/admin/testimonials/:index — Edit customer review
router.put('/testimonials/:index', requireAuth, (req, res) => {
  const idx = parseInt(req.params.index, 10);
  const config = readConfig();

  if (!Array.isArray(config.testimonials) || !config.testimonials[idx]) {
    return res.status(404).json({ error: 'Testimonial not found' });
  }

  const { quote, name, location } = req.body || {};
  config.testimonials[idx] = {
    ...config.testimonials[idx],
    ...(quote !== undefined && { quote: String(quote).trim() }),
    ...(name !== undefined && { name: String(name).trim() }),
    ...(location !== undefined && { location: String(location).trim() }),
  };

  writeConfig(config);
  res.json({ success: true, testimonial: config.testimonials[idx] });
});

// DELETE /api/admin/testimonials/:index — Remove review
router.delete('/testimonials/:index', requireAuth, (req, res) => {
  const idx = parseInt(req.params.index, 10);
  const config = readConfig();

  if (!Array.isArray(config.testimonials) || config.testimonials[idx] === undefined) {
    return res.status(404).json({ error: 'Testimonial not found' });
  }

  config.testimonials.splice(idx, 1);
  writeConfig(config);
  res.json({ success: true, message: 'Testimonial deleted' });
});

module.exports = router;
