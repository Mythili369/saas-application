module.exports = function tenantIsolation(req, res, next) {
  if (req.user.role === 'super_admin') {
    return next(); // super admin bypass
  }

  if (!req.user.tenantId) {
    return res.status(403).json({
      success: false,
      message: 'Tenant context missing'
    });
  }

  req.tenantId = req.user.tenantId;
  next();
};
