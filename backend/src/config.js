// app-wide configuration
// keeps all constants in one place so we don't hardcode values everywhere
// right now just has enums and file paths
// phase 2 will add: status transition rules, jwt secret, db connection string, etc.

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const PORT = process.env.PORT || 3000;

// root of the project — used to build paths to data files
export const ROOT_DIR = path.resolve(__dirname, "..");

// paths to json data files
// these are our "database" for now — each file stores one collection
// will be replaced by mongodb collections in phase 2
export const PATHS = {
  DATA_DIR: path.join(ROOT_DIR, "data"),
  WORK_ORDERS: path.join(ROOT_DIR, "data", "workOrders.json"),
  USERS: path.join(ROOT_DIR, "data", "users.json"),
  UNITS: path.join(ROOT_DIR, "data", "units.json"),
  BUILDINGS: path.join(ROOT_DIR, "data", "buildings.json"),
  CATEGORIES: path.join(ROOT_DIR, "data", "categories.json"),
  AUDIT_LOG: path.join(ROOT_DIR, "data", "audit.log")
};

// allowed values for each field
// used for validation when we implement the routes in phase 2
// also documents what values the system supports — like a mini schema
export const ENUMS = {
  ROLES: ["resident", "manager", "technician"],           // 3 user types in our system
  STATUSES: ["NEW", "IN_PROCESS", "BLOCKED", "DONE"],     // work order lifecycle stages
  PRIORITIES: ["LOW", "MEDIUM", "HIGH", "URGENT"],         // how urgent the request is
  CATEGORY_TYPES: ["plumbing", "electrical", "hvac", "appliance", "structural", "other"]  // what kind of maintenance
};
