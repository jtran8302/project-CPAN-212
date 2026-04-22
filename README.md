# Condo Maintenance Work Order System

## Team Members - Phase 1
- Quang Hung Tran [n01650970] - Session A - slide deck, readme, categories related files
- Silas Kajinaki [n01703372] - Session B - workOrder route js, config js -> this is like basic grounded business rule and setup
- Jayden Clark [n01510051] - Session B - user route js + seed js -> sample data users
- Denzel Mbaki [n01700856] - Session B - user route js + seed js -> sample data users
- Christian Kiyimba [n01707975] - Session A - server js / middleware -> infras 1
- Vishal [n01737533] - Session B - router js / utils -> infras 2

## What Is This

A web app for managing maintenance requests in condo buildings.
Think of it like a ticket system but for stuff that breaks in your apartment.

- Residents report issues (leaking faucet, broken light, etc.)
- Managers see the requests and assign a technician
- Technicians update the status as they work on it

We're building this for the Canadian condo market, starting with Toronto.

## Why This Exists (Business Case)

Right now most condos handle maintenance through emails, phone calls, or paper forms.
Requests get lost, nobody knows the status, and there's no record of what happened.

This system puts everything in one place — residents submit requests,
managers track them, technicians get their assignments. Everyone can see
what's going on without chasing people down.

## What Phase 1 Covers

Phase 1 is just the backend foundation. No working features yet.
We set up the project structure, defined all the API routes,
and created sample data so we know what our models look like.

What's done:
- Express server runs with a health check endpoint
- All API route files exist with endpoint definitions
- Sample data created for all 5 resources (users, buildings, units, categories, work orders)
- Config file with all the enums (statuses, roles, priorities, categories)
- Project structure and folder layout


## How To Run It

```bash
npm install        # install dependencies
npm run seed       # creates sample data in the /data folder
npm start          # starts the server on http://localhost:3000
```

After starting, go to `http://localhost:3000/health` to check if the server is running.
You should see `{ "status": "ok" }`.

# Phase 2 — Team Scope

- Quang Hung Tran — User schema + bcrypt password hashing + JWT login/register + auth middleware (kicks off first, push early so others can protect their routes)
- Christian Kiyimba — MongoDB connection setup + .env config + centralized error handler middleware
- Silas Kajinaki — WorkOrder schema + controller + business rules (status transitions, assignment requirements, completedAt on DONE) + routes
- Jayden Clark — Building schema + controller + routes
- Denzel Mbaki — Unit schema + controller + routes
- Vishal — Category schema + controller + routes + Announcement schema + controller + routes

# Business Rules (enforced in service/controller layer)

Status Transitions — Work orders must follow the defined lifecycle. Invalid transitions are rejected.
NEW --> IN_PROCESS --> DONE
NEW --> BLOCKED
IN_PROCESS --> BLOCKED
BLOCKED --> IN_PROCESS
Role-Based Actions

- Resident: self-register with unit number, submit work orders, view only their own unit's work orders
- Manager: scoped to their building — view all work orders in their building, assign technician, cancel work orders
- Technician: view only work orders assigned to them (can span multiple buildings), update status

Assignment Requirements — A work order cannot move to IN_PROCESS unless a technicianId is set.
Completion Requirements — When status moves to DONE, completedAt timestamp is automatically recorded.
What Phase 3 Covers
Phase 3 builds the React frontend and deploys the full application.
What's done:

(in progress)

# Phase 3 — Team Scope

Quang Hung Tran — Login/Register pages + auth state management (token storage, protected routes in React) — kicks off first so others can test with real auth
Christian Kiyimba — React app setup + navigation bar + app-wide routing
[name] — WorkOrder pages: submit form (resident view), work order list + assign technician (manager view), status update (technician view)
[name] — Building pages: list, detail, register form
[name] — Unit pages: list by building, detail, add/edit form
[name] — Category pages + Announcement pages (manager post, resident view)
How To Run It
bashnpm install        # install dependencies
npm run seed       # creates sample data in the /data folder
npm start          # starts the server on http://localhost:3000
After starting, go to http://localhost:3000/health to check if the server is running.
You should see { "status": "ok" }.
API Routes
These routes are defined but not yet implemented.
They show the planned API structure for the full app.
Health Check
GET /health: confirms the server is running
Auth
POST /api/auth/register: create a new account
POST /api/auth/login: login and receive JWT token
Work Orders (Core Feature)
GET /api/work-orders: list all work orders (supports filters)
GET /api/work-orders/:id: get a single work order by ID
POST /api/work-orders: create a new maintenance request
PUT /api/work-orders/:id: update full work order details
PATCH /api/work-orders/:id/status: update work order status (with special rules)
PATCH /api/work-orders/:id/assign: assign a technician to a work order
DELETE /api/work-orders/:id: delete a work order
Users
GET /api/users: list all users (can filter by role)
GET /api/users/:id: get a single user
POST /api/users: create a new user
PUT /api/users/:id: update user information
DELETE /api/users/:id: delete a user
Buildings
GET /api/buildings: list all buildings
GET /api/buildings/:id: get a single building
POST /api/buildings: register a new building
PUT /api/buildings/:id: update building details
DELETE /api/buildings/:id: delete a building
Units
GET /api/units: list all units (can filter by building)
GET /api/units/:id: get a single unit
POST /api/units: add a unit to a building
PUT /api/units/:id: update unit details
DELETE /api/units/:id: delete a unit
Categories
GET /api/categories: list all maintenance categories
GET /api/categories/:id: get a single category
POST /api/categories: create a new category
DELETE /api/categories/:id: delete a category
Announcements
GET /api/announcements: list all announcements
GET /api/announcements/:id: get a single announcement
POST /api/announcements: create a new announcement (manager only)
DELETE /api/announcements/:id: delete an announcement (manager only)
Data Models
These are the 6 resources in our system.
Work Order
The main thing in the app. A maintenance request from a resident.
- id              unique identifier
- title           short description of the issue
- description     more details about what's wrong
- unitId          which apartment the issue is in
- residentId      who submitted it
- technicianId    who's assigned to fix it (null if not assigned)
- status          where it is in the lifecycle (NEW, IN_PROCESS, BLOCKED, DONE)
- priority        how urgent (LOW, MEDIUM, HIGH, URGENT)
- category        what type of issue (plumbing, electrical, hvac, etc.)
- completedAt     when it was resolved (null until DONE)
- createdAt       when it was submitted
User
People who use the system. There are 3 roles:
- id              unique identifier
- name            full name
- email           must be unique
- password        hashed with bcrypt
- role            resident, manager, or technician
- phone           contact number
- createdAt       when account was created
Building
A condo building in the system.
- id              unique identifier
- name            building name
- address         street address
- floors          number of floors
- managerId       which manager oversees this building
- createdAt       when it was added
Unit
An apartment inside a building.
- id              unique identifier
- unitNumber      apartment number (e.g. "101", "205")
- buildingId      which building this unit is in
- floor           what floor
- residentId      who lives here (null if vacant)
- createdAt       when it was added
Category
Types of maintenance work.
- id              unique identifier
- name            category name (plumbing, electrical, hvac, etc.)
- description     what kind of issues this covers
- createdAt       when it was added
Announcement
Building-wide notices posted by managers.
- id              unique identifier
- title           short title of the announcement
- body            full message content
- buildingId      which building this is for
- postedBy        manager who created it
- createdAt       when it was posted
How The Resources Connect
Building --> has many --> Units --> has many --> Work Orders
    |                      |                        |
    v                      v                        v
Announcement           Resident (user)          Category
                                                    |
                                                    v
                                             Technician (user)
A building has units. Each unit can have a resident.
When a resident creates a work order, they pick their unit and a category.
A manager assigns a technician to the work order.
Managers can post announcements scoped to a building.
Work Order Status Lifecycle
Work orders go through these stages:
NEW --> IN_PROCESS --> DONE
NEW --> BLOCKED
IN_PROCESS --> BLOCKED
BLOCKED --> IN_PROCESS

NEW: just submitted, nobody assigned yet
IN_PROCESS: technician is working on it
BLOCKED: something is preventing progress (e.g. waiting for parts)
DONE: issue is resolved, completedAt is recorded

Project Structure
condo-maintenance-backend/
package.json: defines dependencies and scripts
README.md: setup instructions, scope, data models
src/
server.js: Express setup, mounts router, health check, starts server
router.js: connects URL paths to route files
config.js: stores enums (statuses, roles, priorities) and env config
seed.js: generates sample data

models/
  user.model.js
  workOrder.model.js
  building.model.js
  unit.model.js
  category.model.js
  announcement.model.js

controllers/
  auth.controller.js
  workOrder.controller.js
  building.controller.js
  unit.controller.js
  category.controller.js
  announcement.controller.js

routes/
  auth.routes.js
  workOrder.routes.js
  user.routes.js
  building.routes.js
  unit.routes.js
  category.routes.js
  announcement.routes.js

middleware/
  auth.middleware.js: verifies JWT, attaches user to request
  role.middleware.js: checks user role before allowing access
  error.middleware.js: centralized error handler
  requestLogger.js: logs incoming requests

utils/
  validators.js
  time.js
Tech Stack

Node.js — javascript runtime
Express.js — web framework for building the API
MongoDB + Mongoose — database and schema modeling
JWT — token-based authentication
bcrypt — password hashing
React — frontend (phase 3)
