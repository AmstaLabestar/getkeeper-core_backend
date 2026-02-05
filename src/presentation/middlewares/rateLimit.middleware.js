const DEFAULT_WINDOW_MS = 60 * 1000; // 1 minute
const DEFAULT_MAX = 10;

// Simple in-memory rate limiter (per IP)
module.exports = (options = {}) => {
  const windowMs = options.windowMs || DEFAULT_WINDOW_MS;
  const max = options.max || DEFAULT_MAX;
  const store = new Map();

  return (req, res, next) => {
    const key = req.ip || req.connection?.remoteAddress || 'unknown';
    const now = Date.now();

    const entry = store.get(key);
    if (!entry || now - entry.start > windowMs) {
      store.set(key, { start: now, count: 1 });
      return next();
    }

    entry.count += 1;
    if (entry.count > max) {
      return res.status(429).json({ error: 'Trop de requêtes, réessaie plus tard' });
    }

    return next();
  };
};
