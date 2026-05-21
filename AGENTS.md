# simple-app-express

## Stack
- Express 5 (CommonJS), vanilla JS frontend, pnpm

## Commands
- `npm start` — start server on port 3000
- `pnpm install` — install dependencies (pnpm, not npm)

## Project structure
```
├── server.js            # Entry point (starts the server)
├── src/
│   ├── app.js           # Express app setup (middleware, routes)
│   ├── config/index.js  # Config (port, env)
│   ├── controllers/     # Route handlers (todos.controller.js)
│   ├── services/        # Business logic (todos.service.js)
│   ├── routes/          # Route definitions (todos.routes.js)
│   └── middleware/       # Error handler
├── public/              # Static files
│   ├── index.html       # Todo app UI
│   ├── style.css        # Glassmorphism theme
│   └── app.js           # Client-side JS
└── about.html           # Unused leftover page
```

## API (`/api/todos`)
In-memory storage in `TODO` variable (uppercase).
- `GET /api/todos` — list all
- `POST /api/todos` `{text}` — create
- `PATCH /api/todos/:id` `{text|done}` — update text or toggle
- `DELETE /api/todos/:id` — delete

## Frontend quirks
- Template-based rendering (no framework)
- Click text to edit inline (PATCH on blur/Enter, Escape cancels)
- Toggle button marks done/undone
- Delete button visible on hover only (desktop)
- Search bar filters client-side in real-time

## Notably absent
- No tests, no lint/typecheck config, no CI, no git repo
