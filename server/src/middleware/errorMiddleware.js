import { ApiError } from '../utils/ApiError.js';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

export function notFound(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(error, _req, res, _next) {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal server error';
  if (error.name === 'CastError') { statusCode = 400; message = 'Invalid resource identifier'; }
  if (error.code === 11000) { statusCode = 409; message = 'A resource with that value already exists'; }
  if (statusCode >= 500) logger.error(message, error.stack);
  res.status(statusCode).json({
    success: false,
    message,
    errors: error.errors || [],
    ...(env.nodeEnv === 'development' && { stack: error.stack }),
  });
}
