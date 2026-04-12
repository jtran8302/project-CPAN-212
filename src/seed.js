// seed script — creates sample data in the /data folder
// run with: npm run seed
//
// generates realistic json files with example records so we have
// something to work with during development and testing
//
// covers all 5 resources with enough data to test filters and relationships:
//   - 6 users (2 residents, 2 managers, 2 technicians)
//   - 2 buildings (each with a manager)
//   - 6 units spread across both buildings
//   - 4 categories
//   - 5 work orders in various statuses

import { writeFileSync, mkdirSync } from "fs";
import { randomUUID } from "crypto";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, "..", "data");

mkdirSync(dataDir, { recursive: true });

function writeData(filename, data) {
  writeFileSync(path.join(dataDir, filename), JSON.stringify(data, null, 2));
}

const now = new Date().toISOString();
const id = () => randomUUID();

// --- users ---
// 6 users covering all 3 roles
// password field left out here — will be added in phase 2 via bcrypt hashing
const users = [
  // residents — they submit work orders for their units
  { id: id(), name: "Alice Nguyen",    email: "alice@example.com",   role: "resident",   phone: "416-555-0101", createdAt: now },
  { id: id(), name: "David Park",      email: "david@example.com",   role: "resident",   phone: "416-555-0104", createdAt: now },

  // managers — they oversee buildings and assign technicians
  { id: id(), name: "Bob Martinez",    email: "bob@example.com",     role: "manager",    phone: "416-555-0102", createdAt: now },
  { id: id(), name: "Sarah Kim",       email: "sarah@example.com",   role: "manager",    phone: "416-555-0105", createdAt: now },

  // technicians — they get assigned to fix issues
  { id: id(), name: "Carol Chen",      email: "carol@example.com",   role: "technician", phone: "416-555-0103", createdAt: now },
  { id: id(), name: "Mike Thompson",   email: "mike@example.com",    role: "technician", phone: "416-555-0106", createdAt: now },
];

const [alice, david, bob, sarah, carol, mike] = users;

// --- buildings ---
// 2 buildings, each assigned to a different manager
const buildings = [
  { id: id(), name: "Maple Tower",    address: "100 King St W, Toronto, ON",      floors: 20, managerId: bob.id,   createdAt: now },
  { id: id(), name: "Elm Residences", address: "250 Queen St E, Toronto, ON",     floors: 12, managerId: sarah.id, createdAt: now },
];

const [mapleT, elmR] = buildings;

// --- units ---
// 3 units per building — some occupied, some vacant
const units = [
  // maple tower
  { id: id(), unitNumber: "101", buildingId: mapleT.id, floor: 1,  residentId: alice.id, createdAt: now },
  { id: id(), unitNumber: "205", buildingId: mapleT.id, floor: 2,  residentId: null,      createdAt: now },
  { id: id(), unitNumber: "310", buildingId: mapleT.id, floor: 3,  residentId: null,      createdAt: now },

  // elm residences
  { id: id(), unitNumber: "102", buildingId: elmR.id,   floor: 1,  residentId: david.id,  createdAt: now },
  { id: id(), unitNumber: "204", buildingId: elmR.id,   floor: 2,  residentId: null,       createdAt: now },
  { id: id(), unitNumber: "308", buildingId: elmR.id,   floor: 3,  residentId: null,       createdAt: now },
];

const [unit101, unit205, , unit102] = units;

// --- categories ---
// 4 maintenance types — covers common condo issues
const categories = [
  { id: id(), name: "plumbing",    description: "Water, pipes, drains, and faucets",     createdAt: now },
  { id: id(), name: "electrical",  description: "Lights, outlets, circuit breakers",      createdAt: now },
  { id: id(), name: "hvac",        description: "Heating, cooling, and ventilation",      createdAt: now },
  { id: id(), name: "appliance",   description: "Built-in appliances like stove, fridge", createdAt: now },
];

// --- work orders ---
// 5 work orders in different statuses to cover the full lifecycle
const workOrders = [
  {
    // NEW — just submitted, not yet assigned
    id: id(),
    title: "Leaking kitchen faucet",
    description: "The kitchen faucet has been dripping nonstop since yesterday. Water is pooling under the sink.",
    unitId: unit101.id,
    residentId: alice.id,
    technicianId: null,
    status: "NEW",
    priority: "MEDIUM",
    category: "plumbing",
    completedAt: null,
    createdAt: now,
  },
  {
    // IN_PROCESS — technician assigned and actively working
    id: id(),
    title: "Broken hallway light",
    description: "The hallway light on floor 1 flickers constantly and sometimes goes completely dark.",
    unitId: unit101.id,
    residentId: alice.id,
    technicianId: carol.id,
    status: "IN_PROCESS",
    priority: "LOW",
    category: "electrical",
    completedAt: null,
    createdAt: now,
  },
  {
    // BLOCKED — waiting on parts
    id: id(),
    title: "AC unit not cooling",
    description: "The air conditioning unit makes a loud noise but blows warm air.",
    unitId: unit102.id,
    residentId: david.id,
    technicianId: mike.id,
    status: "BLOCKED",
    blockedReason: "Waiting on replacement compressor part — estimated 3-5 business days.",
    priority: "HIGH",
    category: "hvac",
    completedAt: null,
    createdAt: now,
  },
  {
    // DONE — completed, completedAt is recorded
    id: id(),
    title: "Dishwasher not draining",
    description: "After every cycle the dishwasher has standing water at the bottom.",
    unitId: unit205.id,
    residentId: alice.id,
    technicianId: carol.id,
    status: "DONE",
    priority: "MEDIUM",
    category: "appliance",
    completedAt: now,
    createdAt: now,
  },
  {
    // NEW with URGENT priority — to test priority filters
    id: id(),
    title: "Water leak from ceiling",
    description: "Water is actively dripping from the bathroom ceiling. There may be a pipe burst above.",
    unitId: unit102.id,
    residentId: david.id,
    technicianId: null,
    status: "NEW",
    priority: "URGENT",
    category: "plumbing",
    completedAt: null,
    createdAt: now,
  },
];

// write all data files
writeData("users.json", users);
writeData("buildings.json", buildings);
writeData("units.json", units);
writeData("categories.json", categories);
writeData("workOrders.json", workOrders);

console.log("seed complete — sample data created in /data");
console.log(`  users: ${users.length} (${users.filter(u=>u.role==="resident").length} residents, ${users.filter(u=>u.role==="manager").length} managers, ${users.filter(u=>u.role==="technician").length} technicians)`);
console.log(`  buildings: ${buildings.length}`);
console.log(`  units: ${units.length}`);
console.log(`  categories: ${categories.length}`);
console.log(`  work orders: ${workOrders.length} (statuses: NEW x2, IN_PROCESS, BLOCKED, DONE)`);
