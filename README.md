

# Multi-Tenant SaaS Task Management System

A full-stack **multi-tenant SaaS application** that supports tenant-based authentication, role-based access control, project management, and task assignment.  
Built with **Node.js, Express, PostgreSQL, React, and Docker**.

---

## 🚀 Features

### 🔐 Authentication & Authorization
- Tenant-based login (subdomain / tenant isolation)
- JWT authentication
- Role-based access:
  - **Tenant Admin**
  - **User**

### 🏢 Multi-Tenancy
- Strict tenant isolation at database level
- Each tenant has its own users, projects, and tasks

### 📁 Project Management
- Create, update, delete projects (Admin only)
- List projects per tenant
- View project details

### ✅ Task Management
- Create tasks under projects (Admin only)
- Assign tasks to specific users
- Task statuses:
  - Todo
  - In Progress
  - Completed
- Users can view **only tasks assigned to them**
- Kanban-style task view

### 🐳 Dockerized Setup
- Backend, Database, and Frontend containerized
- Easy setup using `docker compose`

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- Docker

### Frontend
- React
- Axios
- Context API

### DevOps
- Docker
- Docker Compose

---

## 📂 Project Structure



multi-tenant-saas/
│
├── backend/
│ ├── src/
│ │ ├── controllers/
│ │ ├── routes/
│ │ ├── middleware/
│ │ ├── database/
│ │ └── server.js
│ └── Dockerfile
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── auth/
│ │ └── api/
│ └── Dockerfile
│
├── docker-compose.yml
└── README.md


---

## ⚙️ Environment Variables

### Backend (`.env`)


DB_HOST=database
DB_PORT=5432
DB_NAME=saas_db
DB_USER=postgres
DB_PASSWORD=postgres

JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=24h

PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173


---

## ▶️ Run the Project (Docker)

### 1️⃣ Build & Start
```bash
docker compose up --build

2️⃣ Services

Backend: http://localhost:5000

Frontend: http://localhost:3000

PostgreSQL: localhost:5432

🧪 API Overview
Method	Endpoint	Description
POST	/api/auth/login	User login
POST	/api/projects	Create project (Admin)
GET	/api/projects	List projects
GET	/api/projects/:id	Project details
POST	/api/projects/:id/tasks	Create task
GET	/api/projects/:id/tasks	List project tasks
PATCH	/api/tasks/:id/status	Update task status
PUT	/api/tasks/:id	Assign task (Admin)
🧠 Key Learnings

Implemented real-world multi-tenancy

Role-based access control

Secure JWT authentication

Dockerized backend & database

API design with tenant isolation

📌 Future Improvements

Email notifications

Task due date reminders

Audit logs UI

Pagination & search

Deployment to cloud (AWS / Render)