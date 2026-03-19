const express = require('express');
const cors = require('cors');
const errorMiddleware = require('../../../shared/middleware/error.middleware');
const { successResponse } = require('../../../shared/utils/response');

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  return successResponse(res, null, 'Notification Service is healthy');
});

app.use(errorMiddleware);

module.exports = app;
