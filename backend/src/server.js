const fs = require('fs');
const https = require('https');
const app = require('./app');
const { PORT, TLS } = require('./config/env');

const shouldUseHttps = TLS.ENABLE_HTTPS && TLS.SSL_KEY_PATH && TLS.SSL_CERT_PATH;

if (shouldUseHttps) {
  const key = fs.readFileSync(TLS.SSL_KEY_PATH);
  const cert = fs.readFileSync(TLS.SSL_CERT_PATH);

  const server = https.createServer({ key, cert }, app);
  server.listen(PORT, () => {
    console.log(`[Backend] HTTPS server running on https://localhost:${PORT}`);
  });

  function handleShutdown(signal) {
    console.log(`\n[Backend] Received ${signal}. Shutting down gracefully...`);
    server.close(() => {
      console.log('[Backend] Closed remaining HTTPS connections.');
      process.exit(0);
    });

    setTimeout(() => {
      console.error('[Backend] Could not close connections in time, forcefully shutting down');
      process.exit(1);
    }, 10000).unref();
  }

  process.on('SIGINT', () => handleShutdown('SIGINT'));
  process.on('SIGTERM', () => handleShutdown('SIGTERM'));

  module.exports = server;
  return;
}

const server = app.listen(PORT, () => {
  console.log(`[Backend] SaaS API Server running on http://localhost:${PORT}`);
});

// Graceful Shutdown
function handleShutdown(signal) {
  console.log(`\n[Backend] Received ${signal}. Shutting down gracefully...`);
  server.close(() => {
    console.log('[Backend] Closed remaining connections.');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('[Backend] Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000).unref();
}

process.on('SIGINT', () => handleShutdown('SIGINT'));
process.on('SIGTERM', () => handleShutdown('SIGTERM'));

module.exports = server;
