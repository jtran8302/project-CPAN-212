# Condo Maintenance Work Order System

Built for Canada, starting with Toronto.

## Team Members

- Quang Hung Tran [n01650970] — Auth (JWT + Keycloak), User schema, Login/Register pages, React auth state
- Christian Kiyimba [n01707975] — MongoDB connection, error middleware, App layout, Dashboard, Docker Compose, Nginx
- Silas Kajinaki [n01703372] — WorkOrder schema + controller + routes + Work Order pages
- Jayden Clark [n01510051] — Building schema + controller + routes + Building pages
- Denzel Mbaki [n01700856] — Unit schema + controller + routes + Unit pages
- Vishal [n01737533] — Category + Announcement schema + controller + routes + pages

## What Is This

A web app for managing maintenance requests in condo buildings.

- Residents report issues (leaking faucet, broken light, etc.)
- Managers see the requests and assign a technician
- Technicians update the status as they work on it

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB + Mongoose, JWT, bcrypt
- **Frontend**: React (Vite), React Router
- **Auth**: JWT embedded + Keycloak SSO
- **Infrastructure**: Docker, Docker Compose, Nginx (API Gateway), Keycloak

## Project Structure

```
project-phase3/
  backend/          — Express API (Phase 2)
  frontend/         — React app (Phase 3)
  infrastructure/
    nginx/          — API Gateway config + Dockerfile
    keycloak/       — Keycloak Dockerfile
  docker-compose.yml
  README.md
```

## How To Run (Docker)

```bash
# Start all services
docker compose up --build

# App available at http://localhost
# Keycloak admin at http://localhost/keycloak (admin / admin123)
```

## Testing Accounts
- Resident [alice@example.com] password123
- Resident [david@example.com] password123
- Manager [bob@example.com] password123
- Manager [sarah@example.com] password123
- Technician [carol@example.com] password123
- Technician [mike@example.com] password123

## How To Run (Local Development)

```bash
# Terminal 1 — Backend
cd backend
npm install
cp .env.example .env   # fill in values
npm start              # http://localhost:3000

# Terminal 2 — Frontend
cd frontend
npm install
cp .env.example .env   # set VITE_API_BASE_URL=http://localhost:3000/api
npm run dev            # http://localhost:5173
```

## API Routes

### Auth (public)
- `POST /api/auth/register` — create account
- `POST /api/auth/login` — login, receive JWT

### Work Orders (protected)
- `GET /api/work-orders` — list (filtered by role)
- `GET /api/work-orders/:id`
- `POST /api/work-orders`
- `PUT /api/work-orders/:id`
- `PATCH /api/work-orders/:id/status`
- `PATCH /api/work-orders/:id/assign`
- `DELETE /api/work-orders/:id`

### Buildings, Units, Categories, Announcements
- Standard CRUD under `/api/buildings`, `/api/units`, `/api/categories`, `/api/announcements`

## Business Rules

- Work orders follow: NEW → IN_PROCESS → DONE (or BLOCKED at any active stage)
- Cannot move to IN_PROCESS without a technicianId assigned
- BLOCKED requires a reason
- DONE sets completedAt automatically — cannot be deleted
- Announcements: only managers can create/delete

## Work Order Status Lifecycle

```
NEW → IN_PROCESS → DONE
NEW → BLOCKED
IN_PROCESS → BLOCKED
BLOCKED → IN_PROCESS
```
