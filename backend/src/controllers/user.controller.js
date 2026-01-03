// // const pool = require('../config/db');
// // const bcrypt = require('bcryptjs');
// // const { v4: uuidv4 } = require('uuid');

// // exports.addUserToTenant = async (req, res) => {
// //   const { tenantId } = req.params;
// //   const { email, password, fullName, role = 'user' } = req.body;

// //   try {
// //     // ✅ Ensure tenant admin belongs to same tenant
// //     if (req.user.tenantId !== tenantId) {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Unauthorized tenant access'
// //       });
// //     }

// //     // 1️⃣ Get tenant limits
// //     const tenantResult = await pool.query(
// //       'SELECT max_users FROM tenants WHERE id = $1',
// //       [tenantId]
// //     );

// //     if (tenantResult.rows.length === 0) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'Tenant not found'
// //       });
// //     }

// //     const maxUsers = tenantResult.rows[0].max_users;

// //     // 2️⃣ Count current users
// //     const countResult = await pool.query(
// //       'SELECT COUNT(*) FROM users WHERE tenant_id = $1',
// //       [tenantId]
// //     );

// //     if (parseInt(countResult.rows[0].count) >= maxUsers) {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Subscription user limit reached'
// //       });
// //     }

// //     // 3️⃣ Email uniqueness (per tenant)
// //     const emailCheck = await pool.query(
// //       'SELECT id FROM users WHERE email = $1 AND tenant_id = $2',
// //       [email, tenantId]
// //     );

// //     if (emailCheck.rows.length > 0) {
// //       return res.status(409).json({
// //         success: false,
// //         message: 'Email already exists in this tenant'
// //       });
// //     }

// //     // 4️⃣ Hash password
// //     const passwordHash = await bcrypt.hash(password, 10);
// //     const userId = uuidv4();

// //     // 5️⃣ Insert user
// //     await pool.query(
// //       `INSERT INTO users
// //        (id, tenant_id, email, password_hash, full_name, role)
// //        VALUES ($1,$2,$3,$4,$5,$6)`,
// //       [userId, tenantId, email, passwordHash, fullName, role]
// //     );

// //     return res.status(201).json({
// //       success: true,
// //       message: 'User created successfully',
// //       data: {
// //         id: userId,
// //         email,
// //         fullName,
// //         role,
// //         tenantId,
// //         isActive: true,
// //         createdAt: new Date()
// //       }
// //     });

// //   } catch (error) {
// //     console.error(error);
// //     return res.status(500).json({
// //       success: false,
// //       message: 'Internal server error'
// //     });
// //   }
// // };
// // exports.listTenantUsers = async (req, res) => {
// //   const { tenantId } = req.params;

// //   try {
// //     if (req.user.tenantId !== tenantId && req.user.role !== 'super_admin') {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Unauthorized access'
// //       });
// //     }

// //     const result = await pool.query(
// //       `SELECT id, email, full_name, role, is_active, created_at
// //        FROM users
// //        WHERE tenant_id = $1
// //        ORDER BY created_at DESC`,
// //       [tenantId]
// //     );

// //     return res.status(200).json({
// //       success: true,
// //       data: {
// //         users: result.rows,
// //         total: result.rows.length
// //       }
// //     });

// //   } catch (error) {
// //     console.error(error);
// //     return res.status(500).json({
// //       success: false,
// //       message: 'Internal server error'
// //     });
// //   }
// // };
// // exports.updateUser = async (req, res) => {
// //   const { userId } = req.params;
// //   const { fullName, role, isActive } = req.body;
// //   const currentUser = req.user;

// //   try {
// //     const userResult = await pool.query(
// //       'SELECT * FROM users WHERE id = $1',
// //       [userId]
// //     );

// //     if (userResult.rows.length === 0) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'User not found'
// //       });
// //     }

// //     const targetUser = userResult.rows[0];

// //     // Tenant isolation
// //     if (
// //       currentUser.role !== 'super_admin' &&
// //       currentUser.tenantId !== targetUser.tenant_id
// //     ) {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Unauthorized access'
// //       });
// //     }

// //     // Self update rules
// //     if (
// //       currentUser.userId === userId &&
// //       (role !== undefined || isActive !== undefined)
// //     ) {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Not allowed to update role or status'
// //       });
// //     }

// //     // Admin-only updates
// //     if (
// //       currentUser.role !== 'tenant_admin' &&
// //       (role !== undefined || isActive !== undefined)
// //     ) {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Admin access required'
// //       });
// //     }

// //     await pool.query(
// //       `UPDATE users
// //        SET full_name = COALESCE($1, full_name),
// //            role = COALESCE($2, role),
// //            is_active = COALESCE($3, is_active),
// //            updated_at = NOW()
// //        WHERE id = $4`,
// //       [fullName, role, isActive, userId]
// //     );

// //     return res.status(200).json({
// //       success: true,
// //       message: 'User updated successfully'
// //     });

// //   } catch (error) {
// //     console.error(error);
// //     return res.status(500).json({
// //       success: false,
// //       message: 'Internal server error'
// //     });
// //   }
// // };

// // exports.deleteUser = async (req, res) => {
// //   const { userId } = req.params;
// //   const currentUser = req.user;

// //   try {
// //     const userResult = await pool.query(
// //       'SELECT * FROM users WHERE id = $1',
// //       [userId]
// //     );

// //     if (userResult.rows.length === 0) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'User not found'
// //       });
// //     }

// //     const targetUser = userResult.rows[0];

// //     // ❌ Tenant admin cannot delete themselves
// //     if (currentUser.userId === userId) {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Cannot delete yourself'
// //       });
// //     }

// //     // ❌ Tenant isolation
// //     if (
// //       currentUser.role !== 'super_admin' &&
// //       currentUser.tenantId !== targetUser.tenant_id
// //     ) {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Unauthorized access'
// //       });
// //     }

// //     // 1️⃣ Unassign tasks
// //     await pool.query(
// //       'UPDATE tasks SET assigned_to = NULL WHERE assigned_to = $1',
// //       [userId]
// //     );

// //     // 2️⃣ Delete user
// //     await pool.query(
// //       'DELETE FROM users WHERE id = $1',
// //       [userId]
// //     );

// //     return res.status(200).json({
// //       success: true,
// //       message: 'User deleted successfully'
// //     });

// //   } catch (error) {
// //     console.error(error);
// //     return res.status(500).json({
// //       success: false,
// //       message: 'Internal server error'
// //     });
// //   }
// // };
// const pool = require('../config/db');
// const bcrypt = require('bcryptjs');
// const { v4: uuidv4 } = require('uuid');

// /**
//  * LIST USERS (Current Tenant)
//  * Access: tenant_admin
//  */
// exports.listUsers = async (req, res) => {
//   const tenantId = req.user.tenantId;

//   try {
//     if (req.user.role !== 'tenant_admin') {
//       return res.status(403).json({
//         success: false,
//         message: 'Admin access required'
//       });
//     }

//     const result = await pool.query(
//       `SELECT id, email, full_name, role, is_active, created_at
//        FROM users
//        WHERE tenant_id = $1
//        ORDER BY created_at DESC`,
//       [tenantId]
//     );

//     return res.status(200).json({
//       success: true,
//       data: {
//         users: result.rows,
//         total: result.rows.length
//       }
//     });
//   } catch (error) {
//     console.error('List users error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
// };

// /**
//  * ADD USER (Current Tenant)
//  * Access: tenant_admin
//  */
// exports.addUser = async (req, res) => {
//   const tenantId = req.user.tenantId;

//   // ✅ accept both camelCase (frontend) & snake_case (safety)
//   const email = req.body.email;
//   const password = req.body.password;
//   const fullName = req.body.fullName || req.body.full_name;
//   const role = req.body.role || 'user';
//   const isActive = req.body.isActive ?? true;

//   if (!fullName) {
//     return res.status(400).json({
//       success: false,
//       message: 'Full name is required'
//     });
//   }

//   try {
//     if (req.user.role !== 'tenant_admin') {
//       return res.status(403).json({
//         success: false,
//         message: 'Admin access required'
//       });
//     }

//     // 1️⃣ Tenant subscription limit
//     const tenantResult = await pool.query(
//       'SELECT max_users FROM tenants WHERE id = $1',
//       [tenantId]
//     );

//     if (tenantResult.rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: 'Tenant not found'
//       });
//     }

//     const maxUsers = tenantResult.rows[0].max_users;

//     const countResult = await pool.query(
//       'SELECT COUNT(*) FROM users WHERE tenant_id = $1',
//       [tenantId]
//     );

//     if (parseInt(countResult.rows[0].count) >= maxUsers) {
//       return res.status(403).json({
//         success: false,
//         message: 'Subscription user limit reached'
//       });
//     }

//     // 2️⃣ Email uniqueness (per tenant)
//     const emailCheck = await pool.query(
//       'SELECT id FROM users WHERE email = $1 AND tenant_id = $2',
//       [email, tenantId]
//     );

//     if (emailCheck.rows.length > 0) {
//       return res.status(409).json({
//         success: false,
//         message: 'Email already exists in this tenant'
//       });
//     }

//     // 3️⃣ Hash password
//     const passwordHash = await bcrypt.hash(password, 10);
//     const userId = uuidv4();

//     // 4️⃣ Insert user (FIXED)
//     await pool.query(
//       `INSERT INTO users
//        (id, tenant_id, email, password_hash, full_name, role, is_active, created_at)
//        VALUES ($1,$2,$3,$4,$5,$6,$7,NOW())`,
//       [
//         userId,
//         tenantId,
//         email,
//         passwordHash,
//         fullName,
//         role,
//         isActive
//       ]
//     );

//     return res.status(201).json({
//       success: true,
//       message: 'User created successfully',
//       data: {
//         id: userId,
//         email,
//         fullName,
//         role,
//         isActive,
//         tenantId
//       }
//     });

//   } catch (error) {
//     console.error('Add user error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
// };

//     // 3️⃣ Create user
//     const passwordHash = await bcrypt.hash(password, 10);
//     const userId = uuidv4();

//     await pool.query(
//       `INSERT INTO users
//        (id, tenant_id, email, password_hash, full_name, role, is_active)
//        VALUES ($1,$2,$3,$4,$5,$6,true)`,
//       [userId, tenantId, email, passwordHash, fullName, role]
//     );

//     return res.status(201).json({
//       success: true,
//       message: 'User created successfully',
//       data: {
//         id: userId,
//         email,
//         fullName,
//         role,
//         isActive: true,
//         createdAt: new Date()
//       }
//     });
//   } catch (error) {
//     console.error('Add user error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
// };

// /**
//  * UPDATE USER
//  * Access: tenant_admin
//  */
// exports.updateUser = async (req, res) => {
//   const { userId } = req.params;
//   const { fullName, role, isActive } = req.body;
//   const currentUser = req.user;

//   try {
//     if (currentUser.role !== 'tenant_admin') {
//       return res.status(403).json({
//         success: false,
//         message: 'Admin access required'
//       });
//     }

//     const userResult = await pool.query(
//       'SELECT * FROM users WHERE id = $1',
//       [userId]
//     );

//     if (userResult.rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: 'User not found'
//       });
//     }

//     const targetUser = userResult.rows[0];

//     // Tenant isolation
//     if (targetUser.tenant_id !== currentUser.tenantId) {
//       return res.status(403).json({
//         success: false,
//         message: 'Unauthorized access'
//       });
//     }

//     // Prevent self role/status update
//     if (currentUser.userId === userId && (role !== undefined || isActive !== undefined)) {
//       return res.status(403).json({
//         success: false,
//         message: 'Cannot change your own role or status'
//       });
//     }

//     await pool.query(
//       `UPDATE users
//        SET full_name = COALESCE($1, full_name),
//            role = COALESCE($2, role),
//            is_active = COALESCE($3, is_active),
//            updated_at = NOW()
//        WHERE id = $4`,
//       [fullName, role, isActive, userId]
//     );

//     return res.status(200).json({
//       success: true,
//       message: 'User updated successfully'
//     });
//   } catch (error) {
//     console.error('Update user error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
// };

// /**
//  * DELETE USER
//  * Access: tenant_admin
//  */
// exports.deleteUser = async (req, res) => {
//   const { userId } = req.params;
//   const currentUser = req.user;

//   try {
//     if (currentUser.role !== 'tenant_admin') {
//       return res.status(403).json({
//         success: false,
//         message: 'Admin access required'
//       });
//     }

//     if (currentUser.userId === userId) {
//       return res.status(403).json({
//         success: false,
//         message: 'Cannot delete yourself'
//       });
//     }

//     const userResult = await pool.query(
//       'SELECT * FROM users WHERE id = $1',
//       [userId]
//     );

//     if (userResult.rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: 'User not found'
//       });
//     }

//     const targetUser = userResult.rows[0];

//     // Tenant isolation
//     if (targetUser.tenant_id !== currentUser.tenantId) {
//       return res.status(403).json({
//         success: false,
//         message: 'Unauthorized access'
//       });
//     }

//     // Unassign tasks
//     await pool.query(
//       'UPDATE tasks SET assigned_to = NULL WHERE assigned_to = $1',
//       [userId]
//     );

//     // Delete user
//     await pool.query(
//       'DELETE FROM users WHERE id = $1',
//       [userId]
//     );

//     return res.status(200).json({
//       success: true,
//       message: 'User deleted successfully'
//     });
//   } catch (error) {
//     console.error('Delete user error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error'
//     });
//   }
// };
const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

/**
 * LIST USERS (Current Tenant)
 * Access: tenant_admin
 */
exports.listUsers = async (req, res) => {
  const tenantId = req.user.tenantId;

  try {
    if (req.user.role !== 'tenant_admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    const result = await pool.query(
      `SELECT id, email, full_name, role, is_active, created_at
       FROM users
       WHERE tenant_id = $1
       ORDER BY created_at DESC`,
      [tenantId]
    );

    return res.status(200).json({
      success: true,
      data: {
        users: result.rows,
        total: result.rows.length
      }
    });
  } catch (error) {
    console.error('List users error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

/**
 * ADD USER (Current Tenant)
 * Access: tenant_admin
 */
exports.addUser = async (req, res) => {
  const tenantId = req.user.tenantId;

  const email = req.body.email;
  const password = req.body.password;
  const fullName = req.body.fullName || req.body.full_name;
  const role = req.body.role || 'user';
  const isActive = req.body.isActive ?? true;

  if (!fullName) {
    return res.status(400).json({
      success: false,
      message: 'Full name is required'
    });
  }

  try {
    if (req.user.role !== 'tenant_admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    // 1️⃣ Tenant subscription limit
    const tenantResult = await pool.query(
      'SELECT max_users FROM tenants WHERE id = $1',
      [tenantId]
    );

    if (tenantResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Tenant not found'
      });
    }

    const maxUsers = tenantResult.rows[0].max_users;

    const countResult = await pool.query(
      'SELECT COUNT(*) FROM users WHERE tenant_id = $1',
      [tenantId]
    );

    if (parseInt(countResult.rows[0].count) >= maxUsers) {
      return res.status(403).json({
        success: false,
        message: 'Subscription user limit reached'
      });
    }

    // 2️⃣ Email uniqueness (per tenant)
    const emailCheck = await pool.query(
      'SELECT id FROM users WHERE email = $1 AND tenant_id = $2',
      [email, tenantId]
    );

    if (emailCheck.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists in this tenant'
      });
    }

    // 3️⃣ Hash password
    const passwordHash = await bcrypt.hash(password, 10);
    const userId = uuidv4();

    // 4️⃣ Insert user
    await pool.query(
      `INSERT INTO users
       (id, tenant_id, email, password_hash, full_name, role, is_active, created_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,NOW())`,
      [
        userId,
        tenantId,
        email,
        passwordHash,
        fullName,
        role,
        isActive
      ]
    );

    return res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: {
        id: userId,
        email,
        fullName,
        role,
        isActive,
        tenantId
      }
    });
  } catch (error) {
    console.error('Add user error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

/**
 * UPDATE USER
 * Access: tenant_admin
 */
exports.updateUser = async (req, res) => {
  const { userId } = req.params;
  const { fullName, role, isActive } = req.body;
  const currentUser = req.user;

  try {
    if (currentUser.role !== 'tenant_admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    const userResult = await pool.query(
      'SELECT * FROM users WHERE id = $1',
      [userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const targetUser = userResult.rows[0];

    if (targetUser.tenant_id !== currentUser.tenantId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }

    if (
      currentUser.userId === userId &&
      (role !== undefined || isActive !== undefined)
    ) {
      return res.status(403).json({
        success: false,
        message: 'Cannot change your own role or status'
      });
    }

    await pool.query(
      `UPDATE users
       SET full_name = COALESCE($1, full_name),
           role = COALESCE($2, role),
           is_active = $3
           updated_at = NOW()
       WHERE id = $4`,
      [fullName, role, isActive, userId]
    );

    return res.status(200).json({
      success: true,
      message: 'User updated successfully'
    });
  } catch (error) {
    console.error('Update user error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

/**
 * DELETE USER
 * Access: tenant_admin
 */
exports.deleteUser = async (req, res) => {
  const { userId } = req.params;
  const currentUser = req.user;

  try {
    if (currentUser.role !== 'tenant_admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    if (currentUser.userId === userId) {
      return res.status(403).json({
        success: false,
        message: 'Cannot delete yourself'
      });
    }

    const userResult = await pool.query(
      'SELECT * FROM users WHERE id = $1',
      [userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const targetUser = userResult.rows[0];

    if (targetUser.tenant_id !== currentUser.tenantId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }

    await pool.query(
      'UPDATE tasks SET assigned_to = NULL WHERE assigned_to = $1',
      [userId]
    );

    await pool.query(
      'DELETE FROM users WHERE id = $1',
      [userId]
    );

    return res.status(200).json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
