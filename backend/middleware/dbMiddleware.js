/**
 * Express middleware that ensures MongoDB is connected and seeded
 * before handling any /api route (excluding /api/health).
 */
function requireDbReady(ensureDbReady) {
  return async (req, res, next) => {
    if (req.path === '/health') return next();
    try {
      await ensureDbReady();
      return next();
    } catch (err) {
      return res.status(503).json({ error: `Database unavailable: ${err.message}` });
    }
  };
}

module.exports = { requireDbReady };
