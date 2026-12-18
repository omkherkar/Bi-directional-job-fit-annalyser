# MatchIQ — AI-Powered Resume Matching Platform

MatchIQ uses TF-IDF and cosine similarity to match resumes against job descriptions, giving students skill gap analysis and companies ranked candidate lists.

## Tech Stack

**Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Query, Zustand
**Backend**: Node.js, Express, SQLite (better-sqlite3), JWT, bcryptjs

## Prerequisites

- [Node.js](https://nodejs.org/) v18+ (recommend installing via [nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- npm (comes with Node.js)

## Getting Started

```sh
# 1. Clone the repo

# 2. Install dependencies
npm install

# 3. Start both frontend and backend
npm run dev:all
```

This starts:
- **Frontend** at `http://localhost:8080` (Vite dev server with HMR)
- **Backend** at `http://localhost:3001` (Express API server)

The Vite dev server proxies all `/api/*` requests to the backend automatically — no CORS setup needed.

## Demo Accounts

On first run, the database is seeded with demo data. Use these to log in:

| Role | Email | Password |
|------|-------|----------|
| Student | student@demo.com | demo |
| Company | company@demo.com | demo |
| Admin | admin@demo.com | demo |

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start frontend only (port 8080) |
| `npm run server` | Start backend only (port 3001) |
| `npm run dev:all` | Start both frontend and backend |
| `npm run build` | Production build of frontend |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |

## Project Structure

```
├── server/                   # Backend
│   ├── index.ts              # Express entry point
│   ├── db.ts                 # SQLite schema + seed data
│   ├── matching-engine.ts    # TF-IDF matching algorithm
│   ├── middleware/
│   │   └── auth.ts           # JWT auth + role guards
│   └── routes/
│       ├── auth.ts           # Login, register, session restore
│       ├── users.ts          # Admin user management
│       ├── jobs.ts           # Job CRUD
│       ├── resumes.ts        # Resume CRUD
│       └── matching.ts       # Match scoring endpoints
├── src/                      # Frontend
│   ├── pages/                # Route pages (13 pages)
│   ├── components/           # UI components (shadcn + custom)
│   ├── hooks/
│   │   └── useApi.ts         # React Query hooks for all API calls
│   ├── lib/
│   │   ├── api.ts            # Fetch wrapper with JWT auth
│   │   ├── store.ts          # Zustand store (auth state only)
│   │   └── matching-engine.ts # Client-side score helpers
│   └── App.tsx               # Router + providers
├── vite.config.ts            # Vite config with API proxy
└── package.json
```

## API Endpoints

All endpoints are prefixed with `/api`. Protected routes require `Authorization: Bearer <token>` header.

**Auth**
- `POST /api/auth/register` — Create account
- `POST /api/auth/login` — Sign in
- `GET /api/auth/me` — Restore session from token

**Jobs**
- `GET /api/jobs` — List all jobs (supports `?companyId=` filter)
- `POST /api/jobs` — Post a job (company role)
- `DELETE /api/jobs/:id` — Delete a job (owner or admin)

**Resumes**
- `GET /api/resumes` — List resumes (students see own, others see all)
- `GET /api/resumes/mine` — Get current student's resume
- `POST /api/resumes` — Upload/update resume (student role)

**Matching**
- `GET /api/match/jobs` — Get job matches for current student
- `GET /api/match/candidates/:jobId` — Get ranked candidates for a job

**Admin**
- `GET /api/users` — List all users
- `DELETE /api/users/:id` — Delete a user

## Database

SQLite database is auto-created at `server/matchiq.db` on first server start. It's gitignored — each developer gets their own local copy with fresh demo data.

To reset the database, just delete the file and restart the server:

```sh
rm server/matchiq.db
npm run server
```

## Troubleshooting

**Port already in use**: Kill the process on that port and restart.
```sh
lsof -ti:3001 | xargs kill   # backend
lsof -ti:8080 | xargs kill   # frontend
```

**Database issues**: Delete `server/matchiq.db` and restart — it will be recreated with demo data.

**Module not found errors**: Run `npm install` again to make sure all dependencies are installed.
