class AppError extends Error {
  constructor(statusCode, code, message) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

function notFound(req, res, next) {
  next(new AppError(404, 'NOT_FOUND', `Route ${req.method} ${req.originalUrl} tidak ditemukan`));
}

// Harus 4 parameter, kalau tidak Express tidak mengenalinya sebagai error handler.
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || err.status || 500;
  const isServerError = statusCode >= 500;
  if (isServerError) console.error(err);

  res.status(statusCode).json({
    error: {
      code: err instanceof AppError ? err.code : isServerError ? 'INTERNAL_ERROR' : 'BAD_REQUEST',
      message: isServerError ? 'Terjadi kesalahan pada server' : err.message,
    },
  });
}

module.exports = { AppError, notFound, errorHandler };