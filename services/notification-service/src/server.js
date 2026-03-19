require('dotenv').config();
const app = require('./app');
const logger = require('../../../shared/logger/logger');

const PORT = process.env.PORT || 4004;

const server = app.listen(PORT, () => {
  logger.info(`Notification Service running on port ${PORT}`);
});

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Rejection! Shutting down...', err);
  server.close(() => {
    process.exit(1);
  });
});
