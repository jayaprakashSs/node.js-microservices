const express = require('express');
const cors = require('cors');
const errorMiddleware = require('../../../shared/middleware/error.middleware');
const { successResponse } = require('../../../shared/utils/response');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
// app.use('/api/users', require('./modules/user/user.routes'));

// Health check
app.get('/health', (req, res) => {
  return successResponse(res, null, 'User Service is healthy');
});

app.use(errorMiddleware);

module.exports = app;
