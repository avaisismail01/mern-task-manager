# 📋 MERN Task Manager

A full-stack task management web application built with **MongoDB, Express.js, React and Node.js** using a 3-tier architecture. It was developed as the *Project: Software Engineering* (DLMCSPSE01) module of my M.Sc. Computer Science at IU International University of Applied Sciences, Berlin.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-FB015B?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

---

## ✨ Features

- 🔐 **User authentication**: sign up and log in with JWT tokens; passwords hashed with bcrypt
- 🛡️ **Private, per-user data**: every task route is protected by JWT middleware, so each user only sees and edits their own tasks
- ✅ **Task CRUD**: create, view, edit, delete and mark tasks as completed
- 🗂️ **Three views**: List, Board and Calendar
- 🖱️ **Drag and drop**: reorder tasks in the List and Board views
- 🖼️ **Image attachments**: upload an image for a task (Multer, PNG/JPG/GIF/WEBP up to 5 MB)
- 🔔 **In-app notifications**: feedback on every task action
- 🏷️ **Categories, due dates and times**, with server-side validation (Mongoose)

---

## 🏗️ Architecture

```
┌──────────────────────┐      REST / JSON      ┌──────────────────────┐      Mongoose      ┌──────────────┐
│  Frontend (React SPA)│  ───────────────────▶ │ Backend (Express API)│  ───────────────▶  │   MongoDB    │
│  localhost:3000      │  ◀───────────────────  │  localhost:3002      │  ◀───────────────  │              │
└──────────────────────┘    JWT in header      └──────────────────────┘                    └──────────────┘
```

---

## 📁 Project Structure

```
mern-task-manager/
├── backend/
│   ├── controllers/      # Auth logic (register, login)
│   ├── middleware/       # JWT verification
│   ├── models/           # Mongoose schemas (Task, User)
│   ├── routes/           # /api/tasks and /api/auth endpoints
│   ├── uploads/          # Uploaded task images (not committed)
│   ├── server.js         # Express app entry point
│   └── .env.example      # Environment variable template
└── frontend/
    ├── public/           # index.html, icons
    └── src/
        ├── component/    # React components (views, forms, auth, notifications)
        │   └── api.js    # Axios client: base URL, JWT header, session handling
        ├── App.js        # Routing and protected routes
        └── index.js
```

---

## 🔌 API Endpoints

All `/api/tasks` routes require an `Authorization: Bearer <token>` header and only return the logged-in user's tasks.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| GET | `/api/tasks/date/:day/:month/:year` | Get tasks due on a specific date |
| POST | `/api/tasks/add` | Create a task |
| POST | `/api/tasks/:id/image` | Attach an image to a task (`multipart/form-data`, field `image`) |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or newer) and npm
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, or a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string

### 1. Clone the repository

```bash
git clone https://github.com/avaisismail01/mern-task-manager.git
cd mern-task-manager
```

### 2. Start the backend

```bash
cd backend
npm install
cp .env.example .env      # then edit .env with your own values
# generate a JWT_SECRET with:
# node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
npm start                 # runs on http://localhost:3002
```

### 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm start                 # opens http://localhost:3000
```

### 4. Use the app

1. Go to `/signup` and create an account.
2. Log in at `/login`.
3. Add, edit and delete tasks, and switch between List, Board and Calendar views.

---

## ⚙️ Environment Variables

**Backend** (`backend/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | MongoDB connection string | `mongodb://localhost:27017/taskmanager` |
| `PORT` | Port for the Express API | `3002` |
| `JWT_SECRET` | Secret used to sign JWT tokens (required) | any long random string |

**Frontend** (`frontend/.env`, optional)

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | URL of the backend API | `http://localhost:3002/api` |

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React 18, React Router 6, Axios, CSS, Font Awesome |
| Backend | Node.js, Express 4, Mongoose 6, Multer, bcryptjs, jsonwebtoken, express-validator |
| Database | MongoDB |

---

## 🔮 Future Improvements

- Email reminders for upcoming due dates
- Docker Compose setup and cloud deployment (e.g. AWS)
- Unit and integration tests

---

## 👤 Author

**Avais Ismail**: M.Sc. Computer Science, IU International University of Applied Sciences, Berlin

[![LinkedIn](https://img.shields.io/badge/LinkedIn-avaisismail46-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/avaisismail46)
[![GitHub](https://img.shields.io/badge/GitHub-avaisismail01-181717?style=flat&logo=github&logoColor=white)](https://github.com/avaisismail01)

## 📄 License

This project is licensed under the [MIT License](LICENSE).
