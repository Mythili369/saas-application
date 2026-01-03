const express = require('express');
const router = express.Router();

const {
  registerTenant,
  login,
  getCurrentUser
} = require('../controllers/auth.controller');

const authenticate = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');

// API 1: Register Tenant
router.post(
  '/register-tenant',
  validate(['tenantName', 'subdomain', 'adminEmail', 'adminPassword', 'adminFullName']),
  registerTenant
);

// API 2: Login
router.post(
  '/login',
  validate(['email', 'password']),
  login
);

// API 3: Get Current User
router.get(
  '/me',
  authenticate,
  getCurrentUser
);
const { logout } = require('../controllers/auth.controller');

// API 4: Logout
router.post(
  '/logout',
  authenticate,
  logout
);

module.exports = router;
