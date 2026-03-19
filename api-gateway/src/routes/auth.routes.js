const express = require('express');
const router = express.Router();
const authService = require('../services/auth.service');
const { successResponse, errorResponse } = require('../../../shared');

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    return successResponse(res, result.data, result.message);
  } catch (error) {
    next(error);
  }
});

router.post('/register', async (req, res, next) => {
  try {
    const result = await authService.register(req.body);
    return successResponse(res, result.data, result.message, 201);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
