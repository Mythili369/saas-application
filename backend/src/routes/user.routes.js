const express = require('express');
const router = express.Router();

const authenticate = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');

const {
  addUser,
  listUsers,
  updateUser,
  deleteUser
} = require('../controllers/user.controller');

// Add user (tenant_admin only)
router.post(
  '/users',
  authenticate,
  requireRole('tenant_admin'),
  addUser
);

// List users of current tenant
router.get(
  '/users',
  authenticate,
  listUsers
);

// Update user
router.put(
  '/users/:userId',
  authenticate,
  requireRole('tenant_admin'),
  updateUser
);

// Delete user
router.delete(
  '/users/:userId',
  authenticate,
  requireRole('tenant_admin'),
  deleteUser
);

module.exports = router;
