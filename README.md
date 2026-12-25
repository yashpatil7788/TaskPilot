# TaskPilot

TaskPilot is a full-stack employee management portal for managing attendance, leave, payroll and employee access from a single workspace.

## Deployment

**Live frontend:** [https://taskpilot-woad.vercel.app](https://taskpilot-woad.vercel.app)

**Backend API:** [https://taskpilot-api.vercel.app](https://taskpilot-api.vercel.app) · [Health endpoint](https://taskpilot-api.vercel.app/api/health)

TaskPilot runs on Vercel using separate frontend and Express API projects. Deployment changes have been merged into `main`. A dedicated **MongoDB Atlas free cluster** is connected to the production API using a restricted database user. The connection URI is stored as a Vercel production secret. Both production deployments from `main` were verified, and the API health endpoint returned HTTP 200 with `{"status":"ok","database":"connected"}`. Check the health endpoint for current service availability. The first administrator must be seeded before signing in, and invitations/password-reset emails require verified Brevo credentials.

## Features

- Employee ID and password authentication with JWT-protected API routes.
- Role-based access for employees, managers, HR and administrators.
- Attendance clock-in, clock-out and attendance history.
- Leave applications and approval/rejection workflow.
- Payroll records and status management for authorized roles.
- Invitation-based registration, employee search and password recovery.
- Responsive React dashboard. Tasks and teams pages are currently placeholders.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, React Router, Axios, CSS Modules |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcrypt |
| Transactional email | Brevo HTTPS API (production), Nodemailer (optional local SMTP) |
| Hosting | Vercel, MongoDB Atlas |

## Architecture

```mermaid
flowchart LR
  Browser["React frontend / Vercel"] -->|HTTPS REST + JWT| API["Express API / Vercel Function"]
  API --> DB[("MongoDB Atlas")]
  API --> Email["Brevo email API"]
```

## Project structure

```text
TaskPilot/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── utils/
│   └── server.js
└── frontend/vercel.json  # SPA routing
```

## Run locally

Prerequisites: Node.js 22+, npm and a MongoDB database.

```bash
git clone https://github.com/yashpatil7788/TaskPilot.git
cd TaskPilot/backend
npm ci
```

Copy `backend/.env.example` to `backend/.env` and configure the values below. Use a strong random JWT secret.

| Backend variable | Description |
| --- | --- |
| `MONGO_URI` | MongoDB connection string including the database name |
| `JWT_SECRET` | Private, randomly generated signing secret |
| `FRONTEND_URL` | Frontend origin, locally `http://localhost:5173` |
| `PORT` | Local API port (defaults to 5000); only used by the local server |
| `BREVO_API_KEY` | Transactional email API key for production |
| `EMAIL_FROM` | Verified sender email |
| `EMAIL_USER`, `EMAIL_PASSWORD` | Optional Gmail SMTP credentials for local development only |

Start the backend:

```bash
npm run dev
```

In a second terminal, run the frontend:

```bash
cd TaskPilot/frontend
npm ci
npm run dev
```

The frontend runs at http://localhost:5173. Copy `frontend/.env.example` to `frontend/.env` if overriding the local API URL. Set `VITE_API_URL` to the base API URL, including `/api`. Use a separate local or development database; do not copy production secrets into the repository.

### First administrator

Registration is invite-only. On a fresh database, set `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_EMPLOYEE_ID` and `ADMIN_PASSWORD` in your local backend environment (never commit them). Run `npm run seed:admin` from `backend/` to create the initial administrator. Remove these variables afterward. The script refuses to create another administrator if one already exists. Sign in using that employee ID and password; invite other employees from the admin panel.

## Deployment configuration

- **Vercel frontend:** root directory `frontend`, Vite preset, Node.js 22, build command `npm run build`, output `dist`. Configure `VITE_API_URL` to the backend origin followed by `/api`.
- **Vercel backend:** root directory `backend`, Express preset, Node.js 22. The Express entry exports the application and caches the MongoDB connection within each warm function instance. Configure `JWT_SECRET`, `MONGO_URI`, and `FRONTEND_URL` as project environment variables (never commit secrets).
- **Atlas:** use a dedicated free cluster and a least-privilege database user restricted to the application database. The production connection URI is stored as a Vercel secret. For a free Vercel deployment with dynamic outbound IPs, the dedicated Atlas project permits any IP; TLS and authentication are required. Use an IP-restricted or private network for sensitive production workloads. Keep preview and local databases separate.
- **Email:** configure a verified Brevo sender and API key in the backend project. Set `FRONTEND_URL` to the production frontend origin to generate correct invitation/reset URLs.
- **Branches:** `main` is the production deployment branch for both Vercel projects. Pushes to `main` trigger production builds; feature branches are ignored by the configured build rules. Develop future changes on feature branches and merge after review.

`GET /api/health` returns HTTP 200 only after the database connects. Without configuration, database-backed routes return HTTP 503 rather than crashing.

## API overview

| Prefix | Purpose |
| --- | --- |
| `/api/auth` | Login, invite registration, current profile, password reset |
| `/api/users` | User profile |
| `/api/attendance` | Clock in/out, history |
| `/api/leaves` | Leave applications and status |
| `/api/payroll` | Payroll records and reporting |
| `/api/search` | Employee search |

Never share database credentials, JWT secrets or email API keys. The previously committed email app password must be revoked by its account owner; removing it from the latest code does not erase Git history.

## Repository

[TaskPilot on GitHub](https://github.com/yashpatil7788/TaskPilot)
