const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');

exports.createTask = async (req, res) => {
  const { projectId } = req.params;
  const { title, description, assignedTo, priority = 'medium', dueDate } = req.body;
  const { tenantId, role } = req.user;

  // 🔐 ADMIN ONLY
  if (role !== 'tenant_admin') {
    return res.status(403).json({
      success: false,
      message: 'Only admin can create tasks'
    });
  }

  try {
    // 1️⃣ Verify project & tenant
    const projectResult = await pool.query(
      'SELECT tenant_id FROM projects WHERE id = $1',
      [projectId]
    );

    if (projectResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const projectTenantId = projectResult.rows[0].tenant_id;

    if (projectTenantId !== tenantId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }

    // 2️⃣ Validate assigned user (if provided)
    if (assignedTo) {
      const userCheck = await pool.query(
        'SELECT id FROM users WHERE id = $1 AND tenant_id = $2 AND is_active = true',
        [assignedTo, tenantId]
      );

      if (userCheck.rows.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Assigned user does not belong to tenant or is inactive'
        });
      }
    }

    // 3️⃣ Create task
    const taskId = uuidv4();

    await pool.query(
      `INSERT INTO tasks
       (id, project_id, tenant_id, title, description, status, priority, assigned_to, due_date)
       VALUES ($1,$2,$3,$4,$5,'todo',$6,$7,$8)`,
      [taskId, projectId, tenantId, title, description, priority, assignedTo, dueDate]
    );

    return res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: {
        id: taskId,
        projectId,
        title,
        description,
        status: 'todo',
        priority,
        assignedTo,
        dueDate,
        createdAt: new Date()
      }
    });

  } catch (error) {
    console.error('Create task error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
// exports.listProjectTasks = async (req, res) => {
//   const { projectId } = req.params;
//   const { tenantId, role, userId } = req.user;

//   try {
//     // Verify project belongs to tenant
//     const projectCheck = await pool.query(
//       'SELECT tenant_id FROM projects WHERE id = $1',
//       [projectId]
//     );

//     if (projectCheck.rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: 'Project not found'
//       });
//     }

//     if (projectCheck.rows[0].tenant_id !== tenantId) {
//       return res.status(403).json({
//         success: false,
//         message: 'Unauthorized access'
//       });
//     }

//     let query = `
//       SELECT 
//         t.id,
//         t.title,
//         t.description,
//         t.status,
//         t.priority,
//         t.due_date,
//         t.created_at,
//         t.assigned_to,
//         au.full_name AS assigned_to_name,
//         t.completed_by,
//         cu.full_name AS completed_by_name,
//         t.completed_at
//       FROM tasks t
//       LEFT JOIN users au ON au.id = t.assigned_to
//       LEFT JOIN users cu ON cu.id = t.completed_by
//       WHERE t.project_id = $1
//     `;

//     const params = [projectId];

//     // 👤 Normal users see only their assigned tasks
//     if (role === 'user') {
//       query += ' AND t.assigned_to = $2';
//       params.push(userId);
//     }

//     query += ' ORDER BY t.priority DESC, t.due_date ASC';

//     const result = await pool.query(query, params);

//     return res.status(200).json({
//       success: true,
//       data: {
//         tasks: result.rows,
//         total: result.rows.length
//       }
//     });

//   } catch (error) {
//     console.error('List tasks error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
// };

// exports.listProjectTasks = async (req, res) => {
//   const { projectId } = req.params;
//   const { tenantId } = req.user;

//   try {
//     // Verify project ownership
//     const projectCheck = await pool.query(
//       'SELECT tenant_id FROM projects WHERE id = $1',
//       [projectId]
//     );

//     if (projectCheck.rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: 'Project not found'
//       });
//     }

//     if (projectCheck.rows[0].tenant_id !== tenantId) {
//       return res.status(403).json({
//         success: false,
//         message: 'Unauthorized access'
//       });
//     }

//      const result = await pool.query(
//        // Role-based task visibility
// let query = `
//   SELECT 
//     t.id,
//     t.title,
//     t.description,
//     t.status,
//     t.priority,
//     t.due_date,
//     t.created_at,
//     t.assigned_to,
//     u.full_name AS assigned_to_name
//   FROM tasks t
//   LEFT JOIN users u ON u.id = t.assigned_to
//   WHERE t.project_id = $1
// `;

// const params = [projectId];

// // 👤 Normal users see only their tasks
// if (req.user.role === 'user') {
//   query += ' AND t.assigned_to = $2';
//   params.push(req.user.userId);
// }

// query += ' ORDER BY t.priority DESC, t.due_date ASC';

// const result = await pool.query(query, params);

//        [projectId]
//      );
// //      const result = await pool.query(
// //   `
// //   SELECT 
// //     t.id,
// //     t.title,
// //     t.description,
// //     t.status,
// //     t.priority,
// //     t.assigned_to,
// //     t.created_at,
// //     u.full_name AS assigned_user_name
// //   FROM tasks t
// //   LEFT JOIN users u ON t.assigned_to = u.id
// //   WHERE t.project_id = $1
// //   ORDER BY t.created_at DESC
// //   `,
// //   [projectId]
// // );

//     return res.status(200).json({
//       success: true,
//       data: {
//         tasks: result.rows,
//         total: result.rows.length
//       }
//     });

//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
// };
exports.listProjectTasks = async (req, res) => {
  const { projectId } = req.params;
  const { tenantId } = req.user;

  try {
    const projectCheck = await pool.query(
      'SELECT tenant_id FROM projects WHERE id = $1',
      [projectId]
    );

    if (projectCheck.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    if (projectCheck.rows[0].tenant_id !== tenantId) {
      return res.status(403).json({ success: false, message: 'Unauthorized access' });
    }

    let query = `
      SELECT 
        t.id,
        t.title,
        t.description,
        t.status,
        t.priority,
        t.due_date,
        t.created_at,
        t.assigned_to,
        u.full_name AS assigned_to_name
      FROM tasks t
      LEFT JOIN users u ON u.id = t.assigned_to
      WHERE t.project_id = $1
    `;

    const params = [projectId];

    if (req.user.role === 'user') {
      query += ' AND t.assigned_to = $2';
      params.push(req.user.userId);
    }

    query += ' ORDER BY t.priority DESC, t.due_date ASC';

    const result = await pool.query(query, params);

    return res.status(200).json({
      success: true,
      data: {
        tasks: result.rows,
        total: result.rows.length
      }
    });

  } catch (error) {
    console.error('List tasks error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
// exports.listProjectTasks = async (req, res) => {
//   const { projectId } = req.params;
//   const { tenantId, role, userId } = req.user;

//   try {
//     // 1️⃣ Verify project belongs to tenant
//     const projectCheck = await pool.query(
//       'SELECT tenant_id FROM projects WHERE id = $1',
//       [projectId]
//     );

//     if (projectCheck.rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: 'Project not found'
//       });
//     }

//     if (projectCheck.rows[0].tenant_id !== tenantId) {
//       return res.status(403).json({
//         success: false,
//         message: 'Unauthorized access'
//       });
//     }


//     // 2️⃣ Role-based task visibility
//     let query = `
//   // SELECT 
//   //   t.id,
//   //   t.title,
//   //   t.description,
//   //   t.status,
//   //   t.priority,
//   //   t.due_date,
//   //   t.created_at,
//   //   t.assigned_to AS assigned_id,
//   //   u.full_name,
//   //   u.email
//   // FROM tasks t
//   // LEFT JOIN users u ON u.id = t.assigned_to
//   // WHERE t.project_id = $1
//     SELECT 
//   t.id,
//   t.title,
//   t.description,
//   t.status,
//   t.priority,
//   t.due_date,
//   t.created_at,
//   t.assigned_to,
//   au.full_name AS assigned_to_name,
//   t.completed_by,
//   cu.full_name AS completed_by_name,
//   t.completed_at
// FROM tasks t
// LEFT JOIN users au ON au.id = t.assigned_to
// LEFT JOIN users cu ON cu.id = t.completed_by
// WHERE t.project_id = $1
// `;

// const params = [projectId];

// // 👤 NORMAL USERS → only their tasks
// if (req.user.role === 'user') {
//   query += ' AND t.assigned_to = $2';
//   params.push(req.user.userId);
// }

// query += ' ORDER BY t.created_at DESC';

// const result = await pool.query(query, params);

//     // let query = `
//     //   SELECT
//     //     t.id,
//     //     t.project_id,
//     //     t.title,
//     //     t.description,
//     //     t.status,
//     //     t.priority,
//     //     t.due_date,
//     //     t.created_at,
//     //     t.assigned_to,
//     //     u.full_name AS assigned_to_name
//     //   FROM tasks t
//     //   LEFT JOIN users u ON u.id = t.assigned_to
//     //   WHERE t.project_id = $1
//     // `;

//     // const params = [projectId];

//     // // 👤 Normal users → only their tasks
//     // if (role === 'user') {
//     //   query += ' AND t.assigned_to = $2';
//     //   params.push(userId);
//     // }

//     // query += ' ORDER BY t.priority DESC, t.due_date ASC';

//   //  const result = await pool.query(query, params);

//     return res.status(200).json({
//       success: true,
//       data: {
//         tasks: result.rows,
//         total: result.rows.length
//       }
//     });

//   } catch (error) {
//     console.error('List tasks error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
//   exports.updateTaskStatus = async (req, res) => {
//   const { taskId } = req.params;
//   const { status } = req.body;
//   const { tenantId, role, userId } = req.user;

//   try {
//     const taskResult = await pool.query(
//       `SELECT id, assigned_to
//        FROM tasks
//        WHERE id = $1 AND tenant_id = $2`,
//       [taskId, tenantId]
//     );

//     if (taskResult.rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: 'Task not found'
//       });
//     }

//     const task = taskResult.rows[0];

//     // 🔒 USER CAN UPDATE ONLY THEIR TASK
//     if (role === 'user' && task.assigned_to !== userId) {
//       return res.status(403).json({
//         success: false,
//         message: 'You can update only your assigned tasks'
//       });
//     }

//     // ✅ COMPLETION LOGIC
//     let completedBy = null;
//     let completedAt = null;

//     if (status === 'completed') {
//       completedBy = userId;
//       completedAt = new Date();
//     }

//     await pool.query(
//       `UPDATE tasks
//        SET status = $1,
//            completed_by = $2,
//            completed_at = $3,
//            updated_at = NOW()
//        WHERE id = $4`,
//       [status, completedBy, completedAt, taskId]
//     );

//     return res.status(200).json({
//       success: true,
//       message: 'Task status updated'
//     });

//   } catch (error) {
//     console.error('Update task status error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
// };


// };
// exports.updateTaskStatus = async (req, res) => {
//   const { taskId } = req.params;
//   const { status } = req.body;
//   const { tenantId, userId, role } = req.user;

//   try {
//     const taskResult = await pool.query(
//       'SELECT tenant_id, assigned_to FROM tasks WHERE id = $1',
//       [taskId]
//     );

//     if (taskResult.rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: 'Task not found'
//       });
//     }

//     const task = taskResult.rows[0];

//     // 🔒 Tenant isolation
//     if (task.tenant_id !== tenantId) {
//       return res.status(403).json({
//         success: false,
//         message: 'Unauthorized access'
//       });
//     }

//     // 👤 Normal users can update ONLY their tasks
//     if (role === 'user' && task.assigned_to !== userId) {
//       return res.status(403).json({
//         success: false,
//         message: 'Not allowed to update this task'
//       });
//     }

//     // ✅ If completed → store who & when
//     if (status === 'completed') {
//       await pool.query(
//         `UPDATE tasks
//          SET status = $1,
//              completed_by = $2,
//              completed_at = NOW(),
//              updated_at = NOW()
//          WHERE id = $3`,
//         [status, userId, taskId]
//       );
//     } else {
//       await pool.query(
//         `UPDATE tasks
//          SET status = $1,
//              updated_at = NOW()
//          WHERE id = $2`,
//         [status, taskId]
//       );
//     }

//     return res.status(200).json({
//       success: true,
//       message: 'Task status updated'
//     });

//   } catch (error) {
//     console.error('Update task status error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
// };

exports.updateTaskStatus = async (req, res) => {
  const { taskId } = req.params;
  const { status } = req.body;
  const { tenantId } = req.user;

  try {
    const taskResult = await pool.query(
      'SELECT tenant_id FROM tasks WHERE id = $1',
      [taskId]
    );

    if (taskResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    if (taskResult.rows[0].tenant_id !== tenantId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }

    await pool.query(
      'UPDATE tasks SET status = $1, updated_at = NOW() WHERE id = $2',
      [status, taskId]
    );

    return res.status(200).json({
      success: true,
      data: {
        id: taskId,
        status,
        updatedAt: new Date()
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
exports.updateTask = async (req, res) => {
  const { taskId } = req.params;
  const { title, status, assignedTo } = req.body;
  const { tenantId, role } = req.user;

  try {
    // Get task + project
    const taskResult = await pool.query(
      `SELECT t.id, p.tenant_id
       FROM tasks t
       JOIN projects p ON t.project_id = p.id
       WHERE t.id = $1`,
      [taskId]
    );

    if (taskResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Tenant isolation
    if (taskResult.rows[0].tenant_id !== tenantId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }

    // Only admin can assign users
    if (assignedTo && role !== 'tenant_admin') {
      return res.status(403).json({
        success: false,
        message: 'Only admin can assign tasks'
      });
    }

    // Validate assigned user (if provided)
    if (assignedTo) {
      const userCheck = await pool.query(
        `SELECT id FROM users
         WHERE id = $1 AND tenant_id = $2 AND is_active = true`,
        [assignedTo, tenantId]
      );

      if (userCheck.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Assigned user not found or inactive'
        });
      }
    }

    // Update task
    await pool.query(
      `UPDATE tasks
       SET title = COALESCE($1, title),
           status = COALESCE($2, status),
           assigned_to = COALESCE($3, assigned_to),
           updated_at = NOW()
       WHERE id = $4`,
      [title, status, assignedTo, taskId]
    );

    return res.status(200).json({
      success: true,
      message: 'Task updated successfully'
    });

  } catch (error) {
    console.error('Update task error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

exports.deleteTask = async (req, res) => {
  const { taskId } = req.params;
  const { tenantId } = req.user;

  try {
    const result = await pool.query(
      `DELETE FROM tasks
       WHERE id = $1 AND tenant_id = $2
       RETURNING id`,
      [taskId, tenantId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });

  } catch (error) {
    console.error('Delete task error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
exports.assignTaskUser = async (req, res) => {
  const { taskId } = req.params;
  const { userId } = req.body;
  const { tenantId, role } = req.user;

  try {
    // Get task + project
    const taskResult = await pool.query(
      `SELECT t.id, p.tenant_id
       FROM tasks t
       JOIN projects p ON t.project_id = p.id
       WHERE t.id = $1`,
      [taskId]
    );

    if (taskResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    if (taskResult.rows[0].tenant_id !== tenantId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }

    // Only admin can assign
    if (role !== 'tenant_admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    // Validate user belongs to tenant
    const userCheck = await pool.query(
      'SELECT id FROM users WHERE id = $1 AND tenant_id = $2 AND is_active = true',
      [userId, tenantId]
    );

    if (userCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found or inactive'
      });
    }

    // Assign user
    await pool.query(
      'UPDATE tasks SET assigned_to = $1 WHERE id = $2',
      [userId, taskId]
    );

    return res.status(200).json({
      success: true,
      message: 'Task assigned successfully'
    });

  } catch (error) {
    console.error('Assign task error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
// exports.assignTask = async (req, res) => {
//   const { taskId } = req.params;
//   const { assignedTo } = req.body;
//   const { tenantId, role } = req.user;

//   // 🔐 Only admin can assign
//   if (role !== 'tenant_admin') {
//     return res.status(403).json({
//       success: false,
//       message: 'Only admin can assign tasks'
//     });
//   }

//   try {
//     // 1️⃣ Validate user belongs to tenant (or allow unassign)
//     if (assignedTo) {
//       const userCheck = await pool.query(
//         'SELECT id FROM users WHERE id = $1 AND tenant_id = $2 AND is_active = true',
//         [assignedTo, tenantId]
//       );

//       if (userCheck.rows.length === 0) {
//         return res.status(400).json({
//           success: false,
//           message: 'Invalid user for this tenant'
//         });
//       }
//     }

//     // 2️⃣ Update assignment
//     await pool.query(
//       `
//       UPDATE tasks
//       SET assigned_to = $1, updated_at = NOW()
//       WHERE id = $2 AND tenant_id = $3
//       `,
//       [assignedTo || null, taskId, tenantId]
//     );

//     return res.json({
//       success: true,
//       message: 'Task assigned successfully'
//     });

//   } catch (error) {
//     console.error('Assign task error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
// };

