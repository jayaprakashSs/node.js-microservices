const logger = require('../logger/logger');
const { errorResponse } = require('../utils/response');

const errorMiddleware = (err, req, res, next) => {
  logger.error(`${err.message} - ${req.originalUrl}`);
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  return errorResponse(res, message, status);
};

module.exports = errorMiddleware;
