<div align="center">

<img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
<img src="https://img.shields.io/badge/TypeScript-4.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/MongoDB-7-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />

# ProjectFlow

**A full-stack project & task management tool**

[Features](#features) · [Getting Started](#getting-started) · [Seed Data](#seed-data) · [API](#api-routes) · [Folder Structure](#folder-structure)

</div>

---

## Features

```
✅  JWT Authentication       Register / Login / Protected routes
✅  Projects                 Create · Edit · Delete · Search · Paginate
✅  Tasks                    Create · Edit · Delete · Filter by status
✅  Kanban Board             Todo → In Progress → Done
✅  List View                Compact task list per project
✅  Progress Bar             % of tasks completed per project
✅  Stat Card Filters        Click cards to filter project list

```

---

## Getting Started

### Prerequisites

```
Node.js  v18+
MongoDB  running locally  OR  MongoDB Atlas URI
npm      v9+
```

### 1 · Clone

```bash
git clone https://github.com/asmitdev/projectflow.git
cd projectflow
```

### 2 · Backend

```bash
cd backend
npm install
cp .env
```

```bash
# .env
PORT            = 8000
MONGODB_URI     = mongodb://localhost:27017/projectflow
JWT_SECRET      = your_secret_key_here
JWT_EXPIRES_IN  = 7d
NODE_ENV        = development
CLIENT_URL      = http://localhost:3000
```

```bash
npm run dev          # http://localhost:3000
```

### 3 · Frontend

```bash
cd frontend
npm install
cp .env
```

```bash
# .env
REACT_APP_API_URL = http://localhost:8000/api
PORT              = 3000
```

```bash
npm start            # http://localhost:3000
```

---

```
✅  Connected to MongoDB
👤  Created user : test@example.com
📁  Created project : E-Commerce Platform       → 6 tasks
📁  Created project : Mobile Banking App        → 5 tasks
📁  Created project : Company Website Redesign  → 5 tasks


---

## API Routes

```
AUTH
────────────────────────────────────────
POST    /api/auth/register
POST    /api/auth/login
GET     /api/auth/me                 🔒

PROJECTS
────────────────────────────────────────
GET     /api/projects                🔒   ?page &limit &search &status
GET     /api/projects/:id            🔒
POST    /api/projects                🔒
PUT     /api/projects/:id            🔒
DELETE  /api/projects/:id            🔒

TASKS
────────────────────────────────────────
GET     /api/tasks/project/:id       🔒   ?status
POST    /api/tasks/project/:id       🔒
PUT     /api/tasks/:id               🔒
DELETE  /api/tasks/:id               🔒

🔒 = requires  Authorization: Bearer <token>
```

---

## Folder Structure

```
projectflow/
│
├── backend/
│   ├── seeds/
│   │   └── seed.js
│   ├── src/
│   │   ├── config/         db.js
│   │   ├── controllers/    auth · project · task
│   │   ├── middleware/     auth · errorHandler
│   │   ├── models/         User · Project · Task
│   │   └── routes/         auth · project · task
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── api/            axiosInstance · auth · project · task
    │   ├── components/
    │   │   ├── common/     Button · Input · Modal · Badge · Spinner · Navbar
    │   │   ├── projects/   ProjectCard · ProjectForm
    │   │   └── tasks/      TaskCard · TaskForm
    │   ├── context/        AuthContext · ProjectContext · TaskContext
    │   ├── pages/          Login · Register · Dashboard · ProjectDetail
    │   ├── types/          index.ts
    │   └── App.tsx
    ├── .env.example
    └── package.json
```

---

## Scripts

```bash
# Backend
npm run dev       Start dev server  (nodemon)
npm start         Start prod server
npm run seed      Seed database
npm test          Run tests

# Frontend
npm start         Start dev server
npm run build     Production build
npm test          Run tests
```

---

## Known Limitations

```
✗  No refresh token  (single JWT only)
✗  No drag-and-drop  (board columns)
✗  No real-time updates  (no WebSocket)
✗  No team collaboration  (single user per project)
✗  No file attachments
✗  No dark mode
```

---

<div align="center">
  Made with  using React · Node.js · MongoDB
</div>