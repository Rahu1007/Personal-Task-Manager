# Taskscribe — Personal Task Manager

A full-stack personal task manager built with **React + Vite** on the frontend and **Node.js + Express** on the backend, with **JSON file persistence**.

---

## 📁 Project Structure

```
task-manager/
├── client/                         # React + Vite frontend
│   ├── index.html                  # HTML entry point (loads Google Fonts)
│   ├── vite.config.js              # Vite + dev proxy config
│   ├── tailwind.config.js          # Tailwind theme (custom fonts, colors, animations)
│   ├── postcss.config.js           # PostCSS for Tailwind
│   └── src/
│       ├── main.jsx                # React DOM entry
│       ├── App.jsx                 # Root component — state orchestration
│       ├── index.css               # Tailwind directives + global styles
│       ├── api/
│       │   └── tasks.js            # All fetch() calls to backend (single source of truth)
│       ├── hooks/
│       │   └── useTasks.js         # Custom hook: state, filters, CRUD operations
│       ├── utils/
│       │   └── date.js             # isOverdue, formatDate, relativeDue helpers
│       └── components/
│           ├── Header.jsx          # App title + active/completed count badges
│           ├── Toolbar.jsx         # Search input + All/Active/Completed filter pills
│           ├── TaskForm.jsx        # Reusable add/edit form with validation
│           ├── TaskCard.jsx        # Single task: checkbox, title, description, dates, actions
│           ├── ConfirmModal.jsx    # Delete confirmation overlay
│           ├── EmptyState.jsx      # Context-aware empty state UI
│           ├── LoadingSkeleton.jsx # Pulse skeleton cards during initial load
│           ├── ErrorBanner.jsx     # API error display with retry
│           └── Toast.jsx           # Auto-dismiss success/error notification
│
└── server/                         # Node.js + Express backend
    ├── index.js                    # App bootstrap, middleware, routes, error handler
    ├── package.json
    ├── data/
    │   └── tasks.json              # Auto-created on first boot (git-ignored)
    ├── routes/
    │   └── tasks.js                # Route definitions (GET/POST/PUT/DELETE/PATCH)
    ├── controllers/
    │   └── taskController.js       # Business logic for all 5 endpoints
    └── utils/
        └── db.js                   # readTasks() / writeTasks() — JSON file I/O
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Start the backend

```bash
cd server
npm install
npm run dev          # starts on http://localhost:4000
```

### 2. Start the frontend

```bash
cd client
npm install
npm run dev          # starts on http://localhost:5173
```

> Vite proxies all `/tasks` requests to `:4000` automatically — no CORS issues.

Open **http://localhost:5173** in your browser.

---

## 🌐 API Reference

Base URL (local): `http://localhost:4000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Fetch all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Full update of a task |
| DELETE | `/tasks/:id` | Delete a task |
| PATCH | `/tasks/:id/toggle` | Toggle completed flag |

### Task Model

```json
{
  "id": "uuid-v4",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "dueDate": "2025-06-20",
  "completed": false,
  "createdAt": "2025-06-15T10:30:00.000Z"
}
```

### POST /tasks — Request body

```json
{
  "title": "string (required)",
  "description": "string (optional)",
  "dueDate": "YYYY-MM-DD (optional, nullable)"
}
```

---

## ☁️ Deployment

### Backend → Render

1. Push your project to GitHub.
2. Go to [render.com](https://render.com) → **New → Web Service**.
3. Connect your repo.
4. Set:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `node index.js`
   - **Environment Variable**: `NODE_ENV=production`
5. Click **Create Web Service**.

> ⚠️ Render's free tier has ephemeral storage — the `data/tasks.json` file resets on redeploy. For production, replace `db.js` with a real database (MongoDB Atlas free tier, Supabase, etc.).

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project** → Import repo.
2. Set:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
   - **Environment Variable**: `VITE_API_URL=https://your-render-url.onrender.com`
3. Click **Deploy**.

> The `VITE_API_URL` env var tells the frontend where the API lives in production (since the Vite proxy only works in dev).

---

## 🏗️ Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| JSON file persistence | Zero setup, perfect for personal use / demos. Swap `db.js` for a DB adapter without touching controllers. |
| Custom `useTasks` hook | All state + API calls in one place. Components are pure UI. |
| Centralised `api/tasks.js` | Single file to update if base URL or auth changes. |
| Vite proxy in dev | No CORS config needed locally. |
| `uuid` for IDs | Avoids collisions vs. array-index IDs. |
| `ESModules` throughout | Consistent `import/export` in both client and server. |

---

## ✅ Features Checklist

- [x] View all tasks
- [x] Add task (title, description, due date)
- [x] Edit task inline
- [x] Delete task with confirmation modal
- [x] Toggle complete / incomplete
- [x] Filter: All / Active / Completed
- [x] Search by title (real-time)
- [x] Active + completed counts
- [x] Overdue task highlight (left border + badge)
- [x] Empty state UI (context-aware)
- [x] Loading skeleton
- [x] Error banner
- [x] Toast notifications
- [x] Responsive design (mobile-first)
