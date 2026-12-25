# Task Manager

A full-stack MERN task management application with JWT authentication, a responsive Tailwind CSS UI, and a multi-stage Docker setup ready for deployment on Render.

## Features

- User registration and login with stateless JWT authentication (`Authorization: Bearer <token>`)
- Create, view, and delete tasks with priority, category, description, and due date
- Responsive card-based grid layout built with React and Tailwind CSS
- Monolithic production build serving the React frontend directly from Express

## Tech Stack

- **Frontend:** React, Vite, Axios, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT
- **Deployment:** Docker (multi-stage build) & Render

## Project Structure

```text
task-manager/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   └── package.json
├── .dockerignore
├── .gitignore
├── Dockerfile
└── README.md
```

## API Endpoints

Base path: `/api/v1`

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/tasks` | Yes | Fetch all tasks for the authenticated user |
| `POST` | `/task` | Yes | Create a new task |
| `PUT` | `/task/:id` | Yes | Update an existing task |
| `DELETE` | `/task/:id` | Yes | Delete a task |

## Environment Variables

Create a `backend/.env` file for local development (never commit this file):

```env
PORT=10000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Local Development

1. **Backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
2. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Docker Verification

From the `task-manager/` root directory:

```bash
docker build -t task-manager .
docker run -p 10000:10000 -e MONGO_URI="your_uri" -e JWT_SECRET="your_secret" task-manager
```

Open `http://localhost:10000` to test the production bundle locally.

## Deployment (Render)

1. Push your repository to GitHub (ensure `.env` is ignored via `.gitignore`).
2. In Render, click **New + → Web Service** and connect your repository.
3. Select **Runtime: Docker**.
4. Add `MONGO_URI` and `JWT_SECRET` under **Environment**.
5. In MongoDB Atlas, go to **Network Access** and allow `0.0.0.0/0` so Render can connect.
6. Click **Create Web Service** and test your live `.onrender.com` URL.