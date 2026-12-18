const express = require('express');
const multer = require('multer');
const path = require('path');
const { requireAuth } = require('../../middleware/auth');
const { uploadToStorage, deleteFromStorage, listFromStorage, isStorageConfigured } = require('../../services/supabaseStorage');
const { updateSection, readConfig } = require('../../services/configStore');

const router = express.Router();

// ─── Multer: in-memory storage, 250 MB, image/video/audio assets ─────────────
const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'video/mp4', 'audio/mpeg', 'audio/mp3', 'audio/wav'];
const MAX_SIZE_BYTES = 250 * 1024 * 1024; // 250 MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_SIZE_BYTES },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Unsupported file type: ${file.mimetype}. Only JPEG, PNG, WebP, GIF, SVG, MP4, MP3, and WAV are accepted.`));
    }
  },
});

// ─── Helper: generate a unique filename ────────────────────────────────────
function buildStoragePath(section, originalName, targetName) {
  const ext = path.extname(originalName).toLowerCase() || '.jpg';
  const ts = Date.now();
  const safe = section.split('/').map((part) => part.replace(/[^a-z0-9-]/gi, '-').toLowerCase()).filter(Boolean).join('/') || 'general';
  if (targetName) return `${safe}/${targetName}`;
  return `${safe}/${safe.split('/').pop()}-${ts}${ext}`;
}

// ─── GET /api/admin/media/status ───────────────────────────────────────────
// Returns whether Supabase Storage is configured so the UI can adapt.
router.get('/media/status', requireAuth, (_req, res) => {
  res.json({ configured: isStorageConfigured() });
});

// ─── GET /api/admin/media/list ─────────────────────────────────────────────
// List all images in a storage folder.
router.get('/media/list', requireAuth, async (req, res) => {
  if (!isStorageConfigured()) {
    return res.status(503).json({ error: 'Supabase Storage is not configured on this server.' });
  }

  const folder = (req.query.folder || '').trim();
  try {
    const files = await listFromStorage(folder);
    res.json({ files });
  } catch (err) {
    console.error('[media/list]', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ─── POST /api/admin/media/upload ──────────────────────────────────────────
// Upload a single image to Supabase Storage and optionally save the URL
// to a config section (e.g. heroImage, aboutImage, featuredImage).
router.post('/media/upload', requireAuth, upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file provided.' });
  }

  if (!isStorageConfigured()) {
    return res.status(503).json({
      error: 'Supabase Storage is not configured. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to your .env file.',
    });
  }

  const section = (req.body.section || 'general').trim();   // e.g. "hero", "about", "featured"
  const configKey = (req.body.configKey || '').trim();      // e.g. "heroImage", "aboutImage"
  const targetName = (req.body.targetName || '').replace(/[^a-z0-9.-]/gi, '').toLowerCase();

  try {
    const storagePath = buildStoragePath(section, req.file.originalname, targetName);
    const result = await uploadToStorage(req.file.buffer, storagePath, req.file.mimetype);

    // Optionally persist the URL to shopConfig
    if (configKey) {
      updateSection(configKey, result.url);
    }

    res.json({
      success: true,
      url: result.url,
      path: result.path,
      bucket: result.bucket,
      section,
      configKey: configKey || null,
    });
  } catch (err) {
    console.error('[media/upload]', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ─── DELETE /api/admin/media ───────────────────────────────────────────────
// Delete an image from Supabase Storage.
// Body: { path: "hero/hero-1234.jpg", configKey?: "heroImage" }
router.delete('/media', requireAuth, async (req, res) => {
  const { path: filePath, configKey } = req.body || {};

  if (!filePath) {
    return res.status(400).json({ error: 'No file path provided.' });
  }

  if (!isStorageConfigured()) {
    return res.status(503).json({ error: 'Supabase Storage is not configured.' });
  }

  try {
    await deleteFromStorage(filePath);

    // If a configKey was supplied and its current value matches this file, clear it
    if (configKey) {
      const current = readConfig();
      // Only clear if this was the active image (to avoid clearing an already-replaced URL)
      if (typeof current[configKey] === 'string' && current[configKey].includes(filePath)) {
        updateSection(configKey, null);
      }
    }

    res.json({ success: true, path: filePath });
  } catch (err) {
    console.error('[media/delete]', err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
