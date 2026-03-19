const { successResponse, errorResponse } = require('../../../../../shared');
const logger = require('../../../../../shared/logger/logger');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    // Logic for authenticating user (mocked here)
    if (!email || !password) {
      return errorResponse(res, 'Email and password are required', 400);
    }

    logger.info(`User ${email} signed in`);
    return successResponse(res, { token: 'mock-jwt-token' }, 'Login successful');
  } catch (error) {
    next(error);
  }
};

const register = async (req, res, next) => {
  try {
    // Logic for registering user (mocked here)
    return successResponse(res, { id: 1 }, 'User registered successfully', 201);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  register,
};
