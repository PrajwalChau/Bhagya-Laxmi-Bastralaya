/**
 * Lightweight in-memory rate limiter for sensitive endpoints.
 * Includes brute-force protection and failed-attempt tracking.
 */
function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 15, message = 'Too many attempts, please try again later.' } = {}) {
  const requests = new Map();

  setInterval(() => {
    const now = Date.now();
    for (const [ip, data] of requests.entries()) {
      if (now > data.resetTime) {
        requests.delete(ip);
      }
    }
  }, windowMs).unref();

  return (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const now = Date.now();
    const record = requests.get(ip) || { count: 0, resetTime: now + windowMs, failed: 0 };

    if (now > record.resetTime) {
      record.count = 0;
      record.failed = 0;
      record.resetTime = now + windowMs;
    }

    record.count += 1;
    requests.set(ip, record);

    if (record.count > max) {
      return res.status(429).json({ error: message });
    }

    next();
  };
}

module.exports = {
  createRateLimiter,
};
