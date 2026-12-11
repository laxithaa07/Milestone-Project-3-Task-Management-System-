# WorkBoard – Task Management REST API

## Overview
WorkBoard is a backend task management service built with Node.js, Express, MongoDB and Mongoose. It provides REST endpoints to create, read, update, delete, search and organize tasks.

## Features
- Create, view, update and delete tasks.
- Validate title, status and priority.
- Filter tasks by status and priority.
- Search task titles and sort results.
- Summary counts grouped by task status.
- Centralized error responses.
- Environment variables for database configuration.

## Folder structure
```text
03-task-management-api/
├── config/database.js
├── controllers/tasks.js
├── middleware/errors.js
├── models/Task.js
├── routes/taskRoutes.js
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Setup in VS Code
1. Install Node.js LTS.
2. Install MongoDB Community Server or create a MongoDB Atlas database.
3. Open this folder in VS Code and open a terminal.
4. Run `npm install`.
5. Copy `.env.example` to a new file named `.env`.
6. Put your MongoDB connection string in `MONGO_URI`.
7. Run `npm run dev`.
8. The API starts at `http://localhost:5000`.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:taskId` | Get one task |
| PATCH | `/api/tasks/:taskId` | Update a task |
| DELETE | `/api/tasks/:taskId` | Delete a task |
| GET | `/api/tasks/summary` | Count tasks by status |

## Example POST request body
```json
{
  "title": "Complete milestone documentation",
  "description": "Prepare the project report",
  "status": "Pending",
  "priority": "High"
}
```

Use Postman to send requests. For example, filter tasks using:
`GET http://localhost:5000/api/tasks?status=Pending&priority=High&q=milestone`

The API uses PATCH for partial updates. The `taskId` in the URL must be a valid MongoDB document ID.
