const express = require('express');
const router = express.Router();

const authenticate = require('../middleware/auth.middleware');
const requireRole = require('../middleware/role.middleware');

const {
  getTenantDetails,
  updateTenant,
  listTenants
} = require('../controllers/tenant.controller');

/*
  API 5: Get Tenant Details
  Access: Tenant member OR super_admin
*/
router.get(
  '/:tenantId',
  authenticate,
  getTenantDetails
);

/*
  API 6: Update Tenant
  Access: tenant_admin OR super_admin
*/
router.put(
  '/:tenantId',
  authenticate,
  requireRole('tenant_admin', 'super_admin'),
  updateTenant
);

/*
  API 7: List All Tenants
  Access: super_admin ONLY
*/
router.get(
  '/',
  authenticate,
  requireRole('super_admin'),
  listTenants
);

module.exports = router;
