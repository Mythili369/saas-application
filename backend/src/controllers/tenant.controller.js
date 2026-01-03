const pool = require('../config/db');

exports.getTenantDetails = async (req, res) => {
  const { tenantId: paramTenantId } = req.params;
  const { tenantId: userTenantId, role } = req.user;

  // Tenant isolation
  if (role !== 'super_admin' && userTenantId !== paramTenantId) {
    return res.status(403).json({
      success: false,
      message: 'Unauthorized access'
    });
  }

  try {
    const tenantResult = await pool.query(
      `SELECT id, name, subdomain, status, subscription_plan,
              max_users, max_projects, created_at
       FROM tenants
       WHERE id = $1`,
      [paramTenantId]
    );

    if (tenantResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Tenant not found'
      });
    }

    const stats = await pool.query(
      `SELECT
        (SELECT COUNT(*) FROM users WHERE tenant_id = $1) AS total_users,
        (SELECT COUNT(*) FROM projects WHERE tenant_id = $1) AS total_projects,
        (SELECT COUNT(*) FROM tasks WHERE tenant_id = $1) AS total_tasks`,
      [paramTenantId]
    );

    return res.status(200).json({
      success: true,
      data: {
        ...tenantResult.rows[0],
        stats: {
          totalUsers: Number(stats.rows[0].total_users),
          totalProjects: Number(stats.rows[0].total_projects),
          totalTasks: Number(stats.rows[0].total_tasks)
        }
      }
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
exports.updateTenant = async (req, res) => {
  const { tenantId: paramTenantId } = req.params;
  const { role, tenantId: userTenantId } = req.user;
  const { name, status, subscriptionPlan, maxUsers, maxProjects } = req.body;

  if (role === 'tenant_admin' && userTenantId !== paramTenantId) {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }

  if (role === 'tenant_admin' &&
      (status || subscriptionPlan || maxUsers || maxProjects)) {
    return res.status(403).json({
      success: false,
      message: 'Not allowed to update these fields'
    });
  }

  try {
    await pool.query(
      `UPDATE tenants
       SET name = COALESCE($1, name),
           status = COALESCE($2, status),
           subscription_plan = COALESCE($3, subscription_plan),
           max_users = COALESCE($4, max_users),
           max_projects = COALESCE($5, max_projects),
           updated_at = NOW()
       WHERE id = $6`,
      [name, status, subscriptionPlan, maxUsers, maxProjects, paramTenantId]
    );

    return res.status(200).json({
      success: true,
      message: 'Tenant updated successfully'
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
exports.listTenants = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, subdomain, status, subscription_plan, created_at
       FROM tenants
       ORDER BY created_at DESC`
    );

    return res.status(200).json({
      success: true,
      data: {
        tenants: result.rows,
        total: result.rows.length
      }
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
