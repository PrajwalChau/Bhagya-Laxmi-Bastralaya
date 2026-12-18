const express = require('express');
const { readConfig, writeConfig } = require('../../services/configStore');
const { requireAuth } = require('../../middleware/auth');

const router = express.Router();

// GET /api/admin/products — List all categories & products
router.get('/products', requireAuth, (_req, res) => {
  const config = readConfig();
  res.json(config.menuCategories || {});
});

// POST /api/admin/products/category — Create new category
router.post('/products/category', requireAuth, (req, res) => {
  const { name } = req.body || {};
  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Valid category name is required' });
  }

  const categoryName = name.trim();
  const config = readConfig();
  if (!config.menuCategories) config.menuCategories = {};

  if (config.menuCategories[categoryName]) {
    return res.status(409).json({ error: `Category "${categoryName}" already exists` });
  }

  config.menuCategories[categoryName] = [];
  writeConfig(config);
  res.status(201).json({ success: true, categories: config.menuCategories });
});

// DELETE /api/admin/products/category/:name — Delete a category
router.delete('/products/category/:name', requireAuth, (req, res) => {
  const { name } = req.params;
  const config = readConfig();
  if (!config.menuCategories || !config.menuCategories[name]) {
    return res.status(404).json({ error: 'Category not found' });
  }

  delete config.menuCategories[name];
  writeConfig(config);
  res.json({ success: true, message: `Category "${name}" deleted` });
});

// POST /api/admin/products/:category — Add product item
router.post('/products/:category', requireAuth, (req, res) => {
  const { category } = req.params;
  const { name, description, price, image } = req.body || {};

  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Valid product name is required' });
  }

  const config = readConfig();
  if (!config.menuCategories || !config.menuCategories[category]) {
    return res.status(404).json({ error: `Category "${category}" not found` });
  }

  const newItem = {
    name: name.trim(),
    description: String(description || '').trim(),
    price: Number(price) >= 0 ? Number(price) : 0,
    ...(image !== undefined && image !== null ? { image: String(image).trim() || '' } : {}),
  };

  config.menuCategories[category].push(newItem);
  writeConfig(config);
  res.status(201).json({ success: true, items: config.menuCategories[category] });
});

// PUT /api/admin/products/:category/:index — Update product item
router.put('/products/:category/:index', requireAuth, (req, res) => {
  const { category, index } = req.params;
  const idx = parseInt(index, 10);

  const config = readConfig();
  const items = config.menuCategories?.[category];
  if (!items || !items[idx]) {
    return res.status(404).json({ error: 'Product item not found' });
  }

  const { name, description, price, image } = req.body || {};
  items[idx] = {
    ...items[idx],
    ...(name !== undefined && { name: String(name).trim() }),
    ...(description !== undefined && { description: String(description).trim() }),
    ...(price !== undefined && { price: Number(price) >= 0 ? Number(price) : items[idx].price }),
    ...(image !== undefined && { image: String(image).trim() || '' }),
  };

  writeConfig(config);
  res.json({ success: true, item: items[idx] });
});

// DELETE /api/admin/products/:category/:index — Delete product item
router.delete('/products/:category/:index', requireAuth, (req, res) => {
  const { category, index } = req.params;
  const idx = parseInt(index, 10);

  const config = readConfig();
  const items = config.menuCategories?.[category];
  if (!items || items[idx] === undefined) {
    return res.status(404).json({ error: 'Product item not found' });
  }

  items.splice(idx, 1);
  writeConfig(config);
  res.json({ success: true, message: 'Product deleted' });
});

module.exports = router;
