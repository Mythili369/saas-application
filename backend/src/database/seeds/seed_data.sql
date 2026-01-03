-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ================================
-- SUPER ADMIN (NO TENANT)
-- ================================
INSERT INTO users (
    id,
    tenant_id,
    email,
    password_hash,
    full_name,
    role,
    is_active
) VALUES (
    uuid_generate_v4(),
    NULL,
    'superadmin@system.com',
    '$2b$10$0Y9xJzQk5vQ8kG5h1eE6FeFQ9t7mX7uN3xRk1F4WmNn6nKq9b5X7W',
    'System Super Admin',
    'super_admin',
    true
);

-- ================================
-- DEMO TENANT
-- ================================
INSERT INTO tenants (
    id,
    name,
    subdomain,
    status,
    subscription_plan,
    max_users,
    max_projects
) VALUES (
    uuid_generate_v4(),
    'Demo Company',
    'demo',
    'active',
    'pro',
    25,
    15
);

-- ================================
-- TENANT ADMIN
-- ================================
INSERT INTO users (
    id,
    tenant_id,
    email,
    password_hash,
    full_name,
    role,
    is_active
)
SELECT
    uuid_generate_v4(),
    t.id,
    'admin@demo.com',
    '$2b$10$6f8mZP9kZk0mKx1NqZlT6eJZy0PZ6kZ4K7s9Gm9K5T4N6Zk7xFq2',
    'Demo Tenant Admin',
    'tenant_admin',
    true
FROM tenants t
WHERE t.subdomain = 'demo';

-- ================================
-- REGULAR USERS
-- ================================
INSERT INTO users (
    id,
    tenant_id,
    email,
    password_hash,
    full_name,
    role,
    is_active
)
SELECT
    uuid_generate_v4(),
    t.id,
    'user1@demo.com',
    '$2b$10$Qe7Z3D5K0yZp5K9N2nK6GQxW6xN4y5F9ZQnZ2L9Kk1y3G5ZJ4Wq',
    'Demo User One',
    'user',
    true
FROM tenants t
WHERE t.subdomain = 'demo';

INSERT INTO users (
    id,
    tenant_id,
    email,
    password_hash,
    full_name,
    role,
    is_active
)
SELECT
    uuid_generate_v4(),
    t.id,
    'user2@demo.com',
    '$2b$10$Qe7Z3D5K0yZp5K9N2nK6GQxW6xN4y5F9ZQnZ2L9Kk1y3G5ZJ4Wq',
    'Demo User Two',
    'user',
    true
FROM tenants t
WHERE t.subdomain = 'demo';

-- ================================
-- PROJECTS
-- ================================
INSERT INTO projects (
    id,
    tenant_id,
    name,
    description,
    status,
    created_by
)
SELECT
    uuid_generate_v4(),
    t.id,
    'Project Alpha',
    'First demo project',
    'active',
    u.id
FROM tenants t
JOIN users u ON u.email = 'admin@demo.com'
WHERE t.subdomain = 'demo';

INSERT INTO projects (
    id,
    tenant_id,
    name,
    description,
    status,
    created_by
)
SELECT
    uuid_generate_v4(),
    t.id,
    'Project Beta',
    'Second demo project',
    'active',
    u.id
FROM tenants t
JOIN users u ON u.email = 'admin@demo.com'
WHERE t.subdomain = 'demo';

-- ================================
-- TASKS
-- ================================
INSERT INTO tasks (
    id,
    project_id,
    tenant_id,
    title,
    description,
    status,
    priority,
    assigned_to
)
SELECT
    uuid_generate_v4(),
    p.id,
    t.id,
    'Initial Task',
    'First task for project',
    'todo',
    'high',
    u.id
FROM projects p
JOIN tenants t ON t.id = p.tenant_id
JOIN users u ON u.email = 'user1@demo.com'
WHERE p.name = 'Project Alpha';

INSERT INTO tasks (
    id,
    project_id,
    tenant_id,
    title,
    description,
    status,
    priority,
    assigned_to
)
SELECT
    uuid_generate_v4(),
    p.id,
    t.id,
    'Second Task',
    'Another demo task',
    'in_progress',
    'medium',
    u.id
FROM projects p
JOIN tenants t ON t.id = p.tenant_id
JOIN users u ON u.email = 'user2@demo.com'
WHERE p.name = 'Project Beta';
