# Task Manager REST API

A simple full-stack Task Manager built with Express (backend, MVC structure)
and vanilla HTML/CSS/JS (frontend).

## Project Structure
Task Manager API/
├── backend/
│ ├── .env
│ ├── index.js
│ ├── config/env.js
│ ├── data/taskData.js
│ ├── services/taskService.js
│ ├── controllers/taskController.js
│ └── routes/taskRoutes.js
└── frontend/
├── index.html
├── style.css
└── app.js


## Task Model

{ id, title, completed, priority }

- `id`: auto-generated number
- `title`: required string
- `completed`: boolean, defaults to `false`
- `priority`: one of `low` | `medium` | `high`, required

## Setup

```bash
cd backend
npm install
npm run dev
```

The server starts on `http://localhost:3000` (configurable in `.env`).

Then open `frontend/index.html` using the VS Code "Live Server" extension
(right-click the file → "Open with Live Server"). Opening it by double-click
will NOT work correctly, since the browser blocks API requests from `file://` pages.

## Environment Variables (`backend/.env`)

PORT=3000
APP_NAME=Task Manager API


## API Endpoints

| Method | Route             | Description                     |
|--------|-------------------|----------------------------------|
| GET    | /api/tasks        | Get all tasks (supports filters) |
| GET    | /api/tasks/:id    | Get a single task by id          |
| POST   | /api/tasks        | Create a new task                |
| PATCH  | /api/tasks/:id    | Update a task (partial update)   |
| DELETE | /api/tasks/:id    | Delete a task                    |

### Filtering (bonus)
`GET /api/tasks?completed=true&priority=high`

### Example: create a task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Write README","priority":"medium"}'
```

## Error Handling

- `400` — invalid or missing fields on POST/PATCH (e.g. missing title, bad priority)
- `404` — task id not found
- `500` — unexpected server error

## Bonus Features Implemented

- Toggle `completed` via checkbox (PATCH)
- Filtering by `completed` and `priority` query params
- Delete task from the UI

## Troubleshooting

- Run `npm install` inside `backend/` if modules are missing
- Make sure nothing else is using port 3000, or change `PORT` in `.env`
- If the frontend can't reach the API, check the browser console for CORS/fetch errors
  and confirm the backend is running
- Always open the frontend via Live Server (http://), never by double-clicking the file