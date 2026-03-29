export function notFoundHandler(req, res, _next) {
  return res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl
  });
}

export function globalErrorHandler(err, _req, res, _next) {
  console.error('Unhandled error:', err);

  return res.status(500).json({
    error: 'Internal server error'
  });
}
