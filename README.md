# Threat Lens

> **Status: Work in Progress (Active Development)** — Core workspace setup and backend authentication are implemented. Projects, API key management, event ingestion, brute-force detection, the React dashboard, and the Express middleware package are currently in development.
> 
> 

**Threat Lens** is a plug-and-play login-attack monitoring SaaS being built for Express.js applications (MERN stack). The goal is to let developers add a single line of middleware to monitor authentication traffic, detect brute-force login patterns in real time, investigate incidents on a centralized dashboard, and receive email alerts.

> **Design Philosophy:** *Detect only, never block.* Alerts indicate a possible attack rather than definitive proof, and the middleware is designed to never block, slow down, or crash the host application.
> 
> 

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
* [x] User Authentication (`signup`, `signin`, `signout`, `me`) with `bcryptjs` password hashing and JWTs in HTTP-only cookies



### Planned / In Progress

* [ ] **Projects & API Keys:** Cryptographically secure key generation (`crypto.randomBytes`), SHA-256 hashing, one-time key display, and key regeneration
* [ ] **Events Ingestion API:** `POST /api/events` protected by API key verification and rate limiting
* [ ] **Brute-Force Detection Engine:** Trigger High-severity alerts on 5+ failed logins (`401`) from the same IP within 5 minutes, with deduplication
* [ ] **Standalone Middleware (`package/`):** Lightweight `threatlens` Express middleware with fail-safe error handling
* [ ] **React Dashboard (`app/frontend/`):** Overview metrics, live events table, alerts feed, and setup health check ("Send test event")
* [ ] **Incident Investigation:** Alert status workflow (`Open`, `Investigating`, `Resolved`) and timestamped analyst notes
* [ ] **Local Demo Environment:** Sample Express app (`test-app/`) and brute-force simulation script (`attack-script/`)
* [ ] **Email Notifications:** Automated alert delivery via Nodemailer



---

## Workspace Structure

Threat Lens is structured as a single monorepo containing the SaaS platform, middleware package, and local demo environment:

```text
threatlens/
├── app/
│   ├── backend/          # Express 5 + MongoDB REST API (Active)
│   └── frontend/         # React (Vite) monitoring dashboard (Scaffolded)
├── package/              # Standalone Express middleware ("threatlens") (Planned)
├── test-app/             # Sample Express app with /login route for demos (Planned)
└── attack-script/        # Node.js brute-force simulation script (Planned)

```



---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Backend** | Node.js (ES Modules), Express 5, MongoDB, Mongoose, `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `cors`, `dotenv`, `express-rate-limit` *(planned)*, `nodemailer` *(planned)* |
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

### 4. Verify Auth Endpoints Locally

```bash
# Sign up and save the HTTP-only JWT cookie
curl -c cookies.txt -X POST http://localhost:8000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Dev","email":"dev@test.com","password":"password123"}'

# Verify the protected /me route using the saved cookie
curl -b cookies.txt http://localhost:8000/api/auth/me

```



---

## API Reference

### Implemented

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | API health check |
| `POST` | `/api/auth/signup` | Public | Register a new account and set JWT cookie |
| `POST` | `/api/auth/signin` | Public | Authenticate user and set JWT cookie |
| `POST` | `/api/auth/signout` | Public | Clear authentication cookie |
| `GET` | `/api/auth/me` | JWT | Retrieve current authenticated user |
| 

 |  |  |  |

### Planned

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/projects` | JWT | Create a project and return raw API key once |
| `GET` | `/api/projects` | JWT | List user's projects (key prefix only) |
| `POST` | `/api/projects/:id/regenerate-key` | JWT + Owner | Rotate project API key |
| `POST` | `/api/events` | API Key | Ingest login event from middleware |
| `GET` | `/api/events` | JWT + Owner | Fetch login events for owned projects |
| `GET` | `/api/alerts` | JWT + Owner | Fetch security alerts for owned projects |
| `PATCH` | `/api/alerts/:id/status` | JWT + Owner | Update alert status (`Open` / `Investigating` / `Resolved`) |
| 

 |  |  |  |

---

## Security Design Principles

* **Zero Password Capture:** The middleware will never read, log, or transmit passwords—only `time`, `ip`, `username`, `route`, and HTTP `status`.
* **Hashed API Keys:** Keys will be generated with `crypto.randomBytes` (never `Math.random()`) and stored strictly as SHA-256 hashes.
* **Strict Tenant Isolation:** All database queries are scoped by `projectId` and `owner`.
* **Fail-Safe Middleware:** Outbound HTTP calls in `package/` will swallow network errors (`.catch(() => {})`) so a Threat Lens outage never disrupts the host application.
* **Abuse Protection:** `POST /api/events` will be rate-limited, and all secrets are isolated in `.env` files.