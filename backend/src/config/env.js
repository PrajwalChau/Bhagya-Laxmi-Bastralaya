const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const PORT = parseInt(process.env.PORT || '5051', 10);
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const NODE_ENV = process.env.NODE_ENV || 'development';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const JWT_SECRET = process.env.JWT_SECRET || (NODE_ENV === 'production' ? '' : 'development-only-change-this-jwt-secret');
if (NODE_ENV === 'production' && (!ADMIN_PASSWORD || JWT_SECRET.length < 32)) {
  throw new Error('Production requires ADMIN_PASSWORD and a JWT_SECRET of at least 32 characters.');
}
const COOKIE_SECURE = String(process.env.COOKIE_SECURE || 'false').toLowerCase() === 'true';
const ALLOWED_PROXY = String(process.env.ALLOWED_PROXY || 'false').toLowerCase() === 'true';
const CONFIG_PATH = path.resolve(__dirname, '../../shopConfig.json');

module.exports = {
  PORT,
  CLIENT_URL,
  ADMIN_USERNAME,
  ADMIN_PASSWORD,
  JWT_SECRET,
  CONFIG_PATH,
  NODE_ENV,
  COOKIE_SECURE,
  ALLOWED_PROXY,
  SUPABASE_URL: process.env.SUPABASE_URL || null,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || null,
  SUPABASE_STORAGE_BUCKET: process.env.SUPABASE_STORAGE_BUCKET || 'shop-media',
  TLS: {
    ENABLE_HTTPS: String(process.env.ENABLE_HTTPS || 'false').toLowerCase() === 'true',
    SSL_KEY_PATH: process.env.SSL_KEY_PATH || null,
    SSL_CERT_PATH: process.env.SSL_CERT_PATH || null,
  },
};
