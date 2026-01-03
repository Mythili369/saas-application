const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');

/*
 API 12: Create Project
*/
exports.createProject = async (req, res) => {
  const { name, description, status = 'active' } = req.body;
  const { tenantId, userId, role } = req.user;

  // 🔐 ADMIN ONLY
  if (role !== 'tenant_admin') {
    return res.status(403).json({
      success: false,
      message: 'Only admin can create projects'
    });
  }

  // ✅ Project status validation
  const allowedStatuses = ['active', 'archived', 'completed'];
  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid project status'
    });
  }

  try {
    // 1️⃣ Check project limit
    const tenantResult = await pool.query(
      'SELECT max_projects FROM tenants WHERE id = $1',
      [tenantId]
    );

    if (tenantResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Tenant not found'
      });
    }

    const maxProjects = tenantResult.rows[0].max_projects;

    const countResult = await pool.query(
      'SELECT COUNT(*) FROM projects WHERE tenant_id = $1',
      [tenantId]
    );

    if (parseInt(countResult.rows[0].count) >= maxProjects) {
      return res.status(403).json({
        success: false,
        message: 'Project limit reached'
      });
    }

    // 2️⃣ Create project
    const projectId = uuidv4();

    await pool.query(
      `INSERT INTO projects
       (id, tenant_id, name, description, status, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [projectId, tenantId, name, description, status, userId]
    );

    return res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: {
        id: projectId,
        name,
        description,
        status
      }
    });

  } catch (error) {
    console.error('Create project error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};


/*
 API 13: List Projects
*/
exports.listProjects = async (req, res) => {
  const { tenantId } = req.user;

  try {
    const result = await pool.query(
      `SELECT p.id, p.name, p.description, p.status, p.created_at,
              u.id AS creator_id, u.full_name AS creator_name,
              COUNT(t.id) AS task_count,
              COUNT(t.id) FILTER (WHERE t.status = 'completed') AS completed_task_count
       FROM projects p
       JOIN users u ON u.id = p.created_by
       LEFT JOIN tasks t ON t.project_id = p.id
       WHERE p.tenant_id = $1
       GROUP BY p.id, u.id
       ORDER BY p.created_at DESC`,
      [tenantId]
    );

    return res.status(200).json({
      success: true,
      data: {
        projects: result.rows,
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
/*
 API 16: Get Project By ID
*/
exports.getProjectById = async (req, res) => {
  const { projectId } = req.params;
  const { tenantId } = req.user;
 console.log('🔍 getProjectById called', { projectId, tenantId });
  try {
    const result = await pool.query(
      `
      SELECT p.id, p.name, p.description, p.status, p.created_at,
             u.full_name AS creator_name
      FROM projects p
      JOIN users u ON u.id = p.created_by
      WHERE p.id = $1 AND p.tenant_id = $2
      `,
      [projectId, tenantId]
    );
     console.log('📦 DB rows:', result.rows);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

/*
 API 14: Update Project
*/
exports.updateProject = async (req, res) => {
  const { projectId } = req.params;
  const { name, description, status } = req.body;
  const { tenantId, userId, role } = req.user;

  // ✅ Project status validation
  const allowedStatuses = ['active', 'archived', 'completed'];
  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid project status'
    });
  }

  try {
    const projectResult = await pool.query(
      'SELECT * FROM projects WHERE id = $1',
      [projectId]
    );

    if (projectResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const project = projectResult.rows[0];

    if (project.tenant_id !== tenantId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }

    if (role !== 'tenant_admin' && project.created_by !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update project'
      });
    }

    await pool.query(
      `UPDATE projects
       SET name = COALESCE($1, name),
           description = COALESCE($2, description),
           status = COALESCE($3, status),
           updated_at = NOW()
       WHERE id = $4`,
      [name, description, status, projectId]
    );

    return res.status(200).json({
      success: true,
      message: 'Project updated successfully'
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

/*
 API 15: Delete Project
*/
exports.deleteProject = async (req, res) => {
  const { projectId } = req.params;
  const { tenantId, userId, role } = req.user;

  try {
    const projectResult = await pool.query(
      'SELECT * FROM projects WHERE id = $1',
      [projectId]
    );

    if (projectResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const project = projectResult.rows[0];

    if (project.tenant_id !== tenantId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }

    if (role !== 'tenant_admin' && project.created_by !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete project'
      });
    }

    await pool.query(
      'DELETE FROM projects WHERE id = $1',
      [projectId]
    );

    return res.status(200).json({
      success: true,
      message: 'Project deleted successfully'
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
exports.getProjectUsers = async (req, res) => {
  const { projectId } = req.params;
  const { tenantId } = req.user;

  try {
    // Ensure project belongs to tenant
    const projectCheck = await pool.query(
      'SELECT id FROM projects WHERE id = $1 AND tenant_id = $2',
      [projectId, tenantId]
    );

    if (projectCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Fetch active users
    const users = await pool.query(
      `SELECT id, full_name, email, role
       FROM users
       WHERE tenant_id = $1 AND is_active = true
       ORDER BY full_name`,
      [tenantId]
    );

    return res.status(200).json({
      success: true,
      data: {
        users: users.rows
      }
    });

  } catch (error) {
    console.error('Get project users error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

