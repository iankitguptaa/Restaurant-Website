/**
 * 404 Not Found middleware for unmatched API routes.
 */
function notFound(req, res, next) {
  const err = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
}

/**
 * Centralized Express error handler returning JSON error responses.
 */
function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);
  res.status(statusCode).json({
    error: err.message || 'Internal Server Error',
  });
}

module.exports = { notFound, errorHandler };
