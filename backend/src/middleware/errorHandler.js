export function notFoundHandler(_req, res) {
  res.status(404).json({
    timestamp: new Date().toISOString(),
    status: 404,
    error: 'Not Found',
    message: 'Route not found',
  });
}

export function errorHandler(err, _req, res, _next) {
  const status = err.statusCode || 500;
  const message =
    status === 500 ? 'An unexpected error occurred' : err.message || 'Request failed';

  if (status === 500) {
    console.error(err);
  }

  res.status(status).json({
    timestamp: new Date().toISOString(),
    status,
    error: status === 404 ? 'Not Found' : status === 502 ? 'Bad Gateway' : 'Error',
    message,
  });
}
