# TaskPilot

TaskPilot is a full-stack employee management portal for managing attendance, leave, payroll and employee access from a single workspace.

## Deployment

Deployment is being configured on **Netlify** (frontend) and **Render** (REST API), backed by **MongoDB Atlas**. Public URLs will be added after verification.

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
| Hosting | Netlify, Render, MongoDB Atlas |

## Architecture

```mermaid
flowchart LR
  Browser["React frontend / Netlify"] -->|HTTPS REST + JWT| API["Express API / Render"]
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
├── netlify.toml
└── render.yaml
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
| `PORT` | Local API port (defaults to 5000); managed by Render in production |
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

The frontend runs at http://localhost:5173. Copy `frontend/.env.example` to `frontend/.env` if overriding the local API URL. Set `VITE_API_URL` to the base API URL, including `/api`.

### First administrator

Registration is invite-only. On a fresh database, set `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_EMPLOYEE_ID` and `ADMIN_PASSWORD` in your local backend environment (never commit them). Run `npm run seed:admin` from `backend/` to create the initial administrator. Remove these variables afterward. The script refuses to create another administrator if one already exists. Sign in using that employee ID and password; invite other employees from the admin panel.

## Deployment configuration

- **Render**: link the GitHub repository, select the free Node web service, set root directory to `backend`, build command `npm ci`, start command `npm start`, health check `/api/health`. The included Render Blueprint is an alternative configuration. Add server-side secrets in Render, not GitHub.
- **Netlify**: link the repository and deploy the `main` branch. The `netlify.toml` file sets Vite's build directory, output and SPA fallback. Set `VITE_API_URL` to the Render API origin followed by `/api`.
- **Atlas**: create a free cluster and a least-privilege database user. Allow the Render service's outbound IP ranges in the project access list, then configure `MONGO_URI` on Render. Don't make your database publicly accessible unnecessarily.
- **Email**: configure a verified Brevo sender and API key in Render; Render free instances block SMTP ports. Set `FRONTEND_URL` to the exact Netlify production origin for CORS and invitation/reset links.

``GET /api/health`` checks that the API's database connection is ready. Free hosting may sleep when idle; the first request after inactivity can be slower.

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
