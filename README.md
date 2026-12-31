# Threat Lens

> **Status: Work in Progress (Active Development)** — Core workspace setup, backend authentication, and project/API key management are implemented. Event ingestion, brute-force detection, the React dashboard, and the standalone Express middleware package are currently in development.
> 
> 

**Threat Lens** is a plug-and-play login-attack monitoring SaaS being built for Express.js applications (MERN stack). The goal is to let developers add a single line of middleware to monitor authentication traffic, detect brute-force login patterns in real time, investigate incidents on a centralized dashboard, and receive email alerts.

> **Design Philosophy:** *Detect only, never block.* Alerts indicate a possible attack rather than definitive proof, and the middleware is designed to never block, slow down, or crash the host application.

---

## Target Architecture & Data Flow

```text
Client Express App (threatlens middleware)
        │
        ▼  POST /api/events (x-api-key)
Threat Lens API Server (Verify Key → Save Event → Run Detection Rule)
        │
        ▼  Threshold Breached (5+ 401s / 5 min / IP)
Alert Engine ──► MongoDB ──► React Dashboard + Email Notification (Nodemailer)

```

---

## Development Roadmap

### Completed

* [x] Monorepo workspace setup (`app/`, `package/`, `test-app/`, `attack-script/`)
* [x] Express 5 + MongoDB backend boilerplate (`server.js`, DB connection, CORS, error handler, `/api/health`)
* [x] User Authentication (`signup`, `signin`, `signout`, `me`) with `bcryptjs` password hashing and JWTs stored in HTTP-only cookies
* [x] **Projects & API Keys:** Full CRUD (`create`, `list`, `update`, `delete`), project pause/resume (`active` toggle), cryptographically secure `tl_live_` key generation (`crypto.randomBytes`), SHA-256 key hashing, one-time raw key display, and instant key regeneration with strict owner scoping



### Planned / In Progress

* [ ] **Events Ingestion API:** `POST /api/events` protected by `verifyApiKey` middleware (validating SHA-256 hash and `active` status) and `express-rate-limit`
* [ ] **Brute-Force Detection Engine:** Trigger High-severity alerts on 5+ failed logins (`401`) from the same IP within 5 minutes, with deduplication
* [ ] **Standalone Middleware (`package/`):** Lightweight `threatlens` Express middleware with fail-safe error handling
* [ ] **React Dashboard (`app/frontend/`):** Overview metrics, live events table, alerts feed, and setup health check ("Send test event")
* [ ] **Incident Investigation:** Alert status workflow (`Open`, `Investigating`, `Resolved`) and timestamped analyst notes
* [ ] **Local Demo Environment:** Sample Express app (`test-app/`) and brute-force simulation script (`attack-script/`)
* [ ] **Email Notifications:** Automated alert delivery via Nodemailer



---

## Workspace Structure

Threat Lens is organized as a single monorepo containing the SaaS platform, middleware package, and local demo environment:

```text
threatlens/
├── app/
│   ├── backend/          # Express 5 + MongoDB REST API (Active)
│   │   ├── config/       # Database connection
│   │   ├── controllers/  # Auth & Project route handlers
│   │   ├── lib/          # JWT cookie helper & crypto API key utility
│   │   ├── middleware/   # JWT route protection (protectRoute)
│   │   ├── models/       # Mongoose schemas (User, Project)
│   │   ├── routes/       # Express routers (auth, projects)
│   │   └── server.js     # Entry point
│   └── frontend/         # React (Vite) monitoring dashboard (Scaffolded)
├── package/              # Standalone Express middleware ("threatlens") (Planned)
├── test-app/             # Sample Express app with /login route for demos (Planned)
└── attack-script/        # Node.js brute-force simulation script (Planned)

```



---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Backend** | Node.js (ES Modules), Express 5, MongoDB, Mongoose, Node `crypto`, `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `cors`, `dotenv`, `express-rate-limit` *(planned)*, `nodemailer` *(planned)* |
| **Frontend** | React, Vite, `react-router-dom`, `axios` |
| **Middleware** | Standalone Node.js / Express middleware (`threatlens`) |
| 

 |  |

---

## Getting Started (Current Setup)

### Prerequisites

* Node.js (v18+ recommended)
* MongoDB (local instance or MongoDB Atlas)



### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/threatlens.git
cd threatlens

```

### 2. Configure Backend Environment

Create a `.env` file inside `app/backend/` (see `app/backend/.env.example`):

```env
PORT=8000
MONGO_URI=mongodb://127.0.0.1:27017/threatlens
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URI=http://localhost:5173

```



### 3. Run the Backend API

```bash
cd app/backend
npm install
npm run dev

```

The API server runs at `http://localhost:8000`.

### 4. Verify Auth & Projects Endpoints Locally

```bash
# 1. Sign up and save the HTTP-only JWT cookie
curl -c cookies.txt -X POST http://localhost:8000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Dev","email":"dev@test.com","password":"password123"}'

# 2. Verify the protected /me route
curl -b cookies.txt http://localhost:8000/api/auth/me

# 3. Create a project (returns raw apiKey once)
curl -b cookies.txt -X POST http://localhost:8000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"name":"Demo App"}'

# 4. List owned projects (returns apiKeyPrefix only; apiKeyHash is omitted)
curl -b cookies.txt http://localhost:8000/api/projects

# 5. Update project name or pause/resume ingestion (replace <PROJECT_ID>)
curl -b cookies.txt -X PATCH http://localhost:8000/api/projects/<PROJECT_ID> \
  -H "Content-Type: application/json" \
  -d '{"name":"Demo App Prod","active":false}'

# 6. Regenerate API key (invalidates old key and returns new raw apiKey once)
curl -b cookies.txt -X POST http://localhost:8000/api/projects/<PROJECT_ID>/regenerate-key

# 7. Delete a project
curl -b cookies.txt -X DELETE http://localhost:8000/api/projects/<PROJECT_ID>

```



---

## API Reference

### Implemented

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | API health check |
| `POST` | `/api/auth/signup` | Public | Register a new account and set HTTP-only JWT cookie |
| `POST` | `/api/auth/signin` | Public | Authenticate user and set HTTP-only JWT cookie |
| `POST` | `/api/auth/signout` | Public | Clear authentication cookie |
| `GET` | `/api/auth/me` | JWT | Retrieve current authenticated user |
| `POST` | `/api/projects` | JWT | Create a project and return raw `tl_live_` API key once |
| `GET` | `/api/projects` | JWT | List user's projects (newest first, `apiKeyPrefix` only) |
| `PATCH` | `/api/projects/:id` | JWT + Owner | Update project name and/or toggle `active` status |
| `DELETE` | `/api/projects/:id` | JWT + Owner | Delete a project owned by the authenticated user |
| `POST` | `/api/projects/:id/regenerate-key` | JWT + Owner | Rotate project API key and return the new raw key once |
| 

 |  |  |  |

### Planned

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/events` | API Key | Ingest login event from middleware (requires active project) |
| `GET` | `/api/events` | JWT + Owner | Fetch login events for owned projects |
| `GET` | `/api/alerts` | JWT + Owner | Fetch security alerts for owned projects |
| `PATCH` | `/api/alerts/:id/status` | JWT + Owner | Update alert status (`Open` / `Investigating` / `Resolved`) |
| 

 |  |  |  |

---

## Security Design Principles

* **Hashed API Keys:** Keys are generated with `crypto.randomBytes(24).toString('hex')` prefixed with `tl_live_`, hashed with SHA-256 before saving to MongoDB, and returned in plaintext only once upon creation or regeneration. `apiKeyHash` is stripped from list queries, and only the 14-character `apiKeyPrefix` is displayed in the UI.
* **Strict Tenant Isolation:** Every project operation validates the MongoDB `ObjectId` and scopes queries by `owner: req.user._id`. Upcoming event and alert queries will follow the same ownership enforcement.
* **Project Pause Control:** Each project includes an `active` boolean flag so owners can immediately pause event ingestion without deleting the project.
* **Zero Password Capture (Planned Middleware):** The middleware will never read, log, or transmit passwords—only `time`, `ip`, `username`, `route`, and HTTP `status`.
* **Fail-Safe Middleware (Planned):** Outbound HTTP calls in `package/` will swallow network errors (`.catch(() => {})`) so a Threat Lens outage never disrupts the host application.
* **Abuse Protection:** `POST /api/events` will be rate-limited, and all secrets are isolated in `.env` files.