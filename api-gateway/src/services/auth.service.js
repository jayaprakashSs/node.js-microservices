const axios = require('axios');

const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:4001/api/auth';

const login = async (email, password) => {
  try {
    const response = await axios.post(`${AUTH_SERVICE_URL}/login`, { email, password });
    return response.data;
  } catch (error) {
    throw error;
  }
};

const register = async (userData) => {
  try {
    const response = await axios.post(`${AUTH_SERVICE_URL}/register`, userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  login,
  register,
};
