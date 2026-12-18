const express = require('express');
const helmet = require('helmet');
const corsMiddleware = require('./middleware/cors');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./modules/auth/routes');
const configRoutes = require('./modules/config/routes');
const productRoutes = require('./modules/products/routes');
const catalogRoutes = require('./modules/products/catalogRoutes');
const testimonialRoutes = require('./modules/testimonials/routes');
const mediaRoutes = require('./modules/media/routes');

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        baseUri: ["'self'"],
        objectSrc: ["'none'"],
        imgSrc: ["'self'", 'data:', 'blob:', 'https://*.supabase.co'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'", 'http://localhost:5051', 'http://localhost:3000', 'https://*.supabase.co'],
        frameSrc: ["'self'", 'https://www.google.com'],
        formAction: ["'self'", 'https://wa.me'],
        upgradeInsecureRequests: [],
      },
    },
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
    noSniff: true,
    frameguard: { action: 'sameorigin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    ieNoOpen: true,
    xssFilter: false,
  })
);

app.use(corsMiddleware);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.use((req, res, next) => {
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('X-DNS-Prefetch-Control', 'off');
  res.setHeader('Cache-Control', 'no-store');
  if (req.secure || req.headers['x-forwarded-proto'] === 'https') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  }
  next();
});

app.use((req, _res, next) => {
  if (req.url !== '/api/health') {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  }
  next();
});

app.use('/api', configRoutes);
app.use('/api', catalogRoutes);
app.use('/api/admin', authRoutes);
app.use('/api/admin', productRoutes);
app.use('/api/admin', testimonialRoutes);
app.use('/api/admin', mediaRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
