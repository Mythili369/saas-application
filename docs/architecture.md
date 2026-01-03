
# 🏗️ Architecture Document

**Multi-Tenant SaaS Platform – Project & Task Management System**

---

## 1. System Architecture Overview

The Multi-Tenant SaaS Platform is designed using a **three-tier architecture** consisting of a frontend client, backend API server, and a relational database. The system supports multiple organizations (tenants) within a single deployment while ensuring strict data isolation, role-based access control, and scalability.

The application is fully containerized using Docker and orchestrated with Docker Compose to enable one-command deployment.

---

## 2. High-Level System Architecture

### 2.1 Architecture Components

The system consists of the following core components:

#### 1. Client (Browser)

* Used by end users to access the application
* Communicates with the frontend application over HTTP/HTTPS

#### 2. Frontend Application

* Built using React
* Handles UI rendering, routing, and client-side validation
* Stores JWT token after login
* Sends authenticated requests to backend APIs

#### 3. Backend API Server

* Built using Node.js and Express
* Exposes RESTful APIs
* Handles authentication, authorization, and business logic
* Enforces tenant isolation and subscription limits
* Generates audit logs for critical actions

#### 4. Database (PostgreSQL)

* Shared database and shared schema
* Stores all tenants’ data
* Uses foreign keys and indexes for data integrity and performance

---

### 2.2 System Architecture Diagram

The high-level architecture diagram illustrates the interaction between the client, frontend, backend, and database, along with the authentication flow.

📌 **Diagram Location:**
`docs/images/system-architecture.png`

**Diagram Description:**

* Browser sends requests to the frontend application
* Frontend communicates with backend API
* Backend interacts with the PostgreSQL database
* JWT token is issued by backend and sent to frontend
* Frontend includes JWT token in Authorization header for protected requests

---

## 3. Authentication & Authorization Flow

### 3.1 Authentication Flow

1. User logs in using email, password, and tenant subdomain
2. Backend validates credentials
3. Backend generates a JWT token with payload:

   * `userId`
   * `tenantId` (null for super_admin)
   * `role`
4. Token is returned to frontend
5. Frontend stores token and attaches it to subsequent requests

JWT tokens have a **24-hour expiry**.

---

### 3.2 Authorization (RBAC)

Role-Based Access Control is enforced at the API level:

* **Super Admin**

  * Access to all tenants
  * Can update subscription plans and tenant status
* **Tenant Admin**

  * Full control within own tenant
  * Cannot manage other tenants
* **User**

  * Limited access to assigned projects and tasks

Authorization middleware validates role and tenant access on every protected endpoint.

---

## 4. Multi-Tenancy & Data Isolation

### 4.1 Tenant Identification

* Each tenant has a unique `tenant_id` and `subdomain`
* Tenant is identified during login via subdomain
* Tenant context is stored in JWT token

---

### 4.2 Data Isolation Strategy

* All core tables include a `tenant_id` column
* Queries are automatically filtered using `tenant_id` from JWT
* Client-provided `tenant_id` is never trusted
* Super admin users have `tenant_id = NULL` and bypass tenant filtering

---

## 5. Database Schema Design

### 5.1 Entity Relationship Diagram (ERD)

The database uses a **shared schema multi-tenancy model** with strict foreign key relationships.

📌 **Diagram Location:**
`docs/images/database-erd.png`

---

### 5.2 Tables Overview

#### tenants

* Stores organization details
* Defines subscription limits
* Parent table for tenant-scoped data

#### users

* Belongs to a tenant (except super_admin)
* Stores authentication and role information
* Email is unique per tenant

#### projects

* Belongs to a tenant
* Created by a user
* Contains multiple tasks

#### tasks

* Belongs to a project and tenant
* Can be assigned to a user
* Tracks status and priority

#### audit_logs

* Records important system actions
* Linked to tenant and user
* Used for security and compliance

---

### 5.3 Foreign Keys & Indexing

* All `tenant_id` columns are indexed for performance
* Foreign key constraints enforce referential integrity
* Cascade delete is used where appropriate

---

## 6. API Architecture

### 6.1 API Modules

The backend API is organized into the following modules:

* Authentication
* Tenant Management
* User Management
* Project Management
* Task Management

---

### 6.2 API Endpoint List

#### Authentication Module

| Method | Endpoint                  | Auth Required | Role   |
| ------ | ------------------------- | ------------- | ------ |
| POST   | /api/auth/register-tenant | No            | Public |
| POST   | /api/auth/login           | No            | Public |
| GET    | /api/auth/me              | Yes           | Any    |
| POST   | /api/auth/logout          | Yes           | Any    |

---

#### Tenant Management Module

| Method | Endpoint               | Auth Required | Role                       |
| ------ | ---------------------- | ------------- | -------------------------- |
| GET    | /api/tenants/:tenantId | Yes           | Tenant Admin / Super Admin |
| PUT    | /api/tenants/:tenantId | Yes           | Tenant Admin / Super Admin |
| GET    | /api/tenants           | Yes           | Super Admin                |

---

#### User Management Module

| Method | Endpoint                     | Auth Required | Role                |
| ------ | ---------------------------- | ------------- | ------------------- |
| POST   | /api/tenants/:tenantId/users | Yes           | Tenant Admin        |
| GET    | /api/tenants/:tenantId/users | Yes           | Tenant Users        |
| PUT    | /api/users/:userId           | Yes           | Tenant Admin / Self |
| DELETE | /api/users/:userId           | Yes           | Tenant Admin        |

---

#### Project Management Module

| Method | Endpoint                 | Auth Required | Role                   |
| ------ | ------------------------ | ------------- | ---------------------- |
| POST   | /api/projects            | Yes           | Tenant Users           |
| GET    | /api/projects            | Yes           | Tenant Users           |
| PUT    | /api/projects/:projectId | Yes           | Tenant Admin / Creator |
| DELETE | /api/projects/:projectId | Yes           | Tenant Admin / Creator |

---

#### Task Management Module

| Method | Endpoint                       | Auth Required | Role         |
| ------ | ------------------------------ | ------------- | ------------ |
| POST   | /api/projects/:projectId/tasks | Yes           | Tenant Users |
| GET    | /api/projects/:projectId/tasks | Yes           | Tenant Users |
| PATCH  | /api/tasks/:taskId/status      | Yes           | Tenant Users |
| PUT    | /api/tasks/:taskId             | Yes           | Tenant Users |

---

## 7. Conclusion

This architecture ensures a secure, scalable, and maintainable multi-tenant SaaS system. By combining strict tenant isolation, JWT-based authentication, RBAC, and Docker-based deployment, the platform meets all functional and non-functional requirements defined in the project specification.

---
