const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const errorMiddleware = require('../../shared/middleware/error.middleware');
const { successResponse } = require('../../shared/utils/response');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Health check
app.get('/health', (req, res) => {
  return successResponse(res, null, 'API Gateway is health');
});

// Import basic routes for services proxying
app.use('/api/auth', require('./routes/auth.routes'));
// app.use('/api/users', require('./routes/user.routes'));
// app.use('/api/orders', require('./routes/order.routes'));

app.use(errorMiddleware);

module.exports = app;
