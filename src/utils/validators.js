// validation helper functions
// used in route handlers to check if request data is correct before saving
//
// pattern: collect all errors into an array, return { ok, errors }
// so the route handler can send back a clear 400 response with what went wrong
//
// example usage:
//   const { ok, errors } = validateCreateWorkOrder(req.body);
//   if (!ok) return res.status(400).json({ errors });

import { ENUMS } from "../config.js";

// core helper — collect errors into an array
function validate(checks) {
  const errors = [];
  for (const { condition, message } of checks) {
    if (condition) errors.push(message);
  }
  return { ok: errors.length === 0, errors };
}

// ---- user validators ----

export function validateCreateUser({ name, email, role }) {
  return validate([
    { condition: !name || name.trim().length < 2,       message: "name must be at least 2 characters" },
    { condition: !email || !email.includes("@"),        message: "a valid email is required" },
    { condition: !role,                                 message: "role is required" },
    { condition: role && !ENUMS.ROLES.includes(role),   message: `role must be one of: ${ENUMS.ROLES.join(", ")}` },
  ]);
}

export function validateUpdateUser({ email, role }) {
  return validate([
    { condition: email !== undefined && !email.includes("@"),          message: "a valid email is required" },
    { condition: role !== undefined && !ENUMS.ROLES.includes(role),    message: `role must be one of: ${ENUMS.ROLES.join(", ")}` },
  ]);
}

// ---- work order validators ----

export function validateCreateWorkOrder({ title, description, unitId, residentId, priority, category }) {
  return validate([
    { condition: !title || title.trim().length < 3,                              message: "title must be at least 3 characters" },
    { condition: !description || description.trim().length < 5,                  message: "description must be at least 5 characters" },
    { condition: !unitId,                                                        message: "unitId is required" },
    { condition: !residentId,                                                    message: "residentId is required" },
    { condition: priority && !ENUMS.PRIORITIES.includes(priority),               message: `priority must be one of: ${ENUMS.PRIORITIES.join(", ")}` },
    { condition: category && !ENUMS.CATEGORY_TYPES.includes(category),           message: `category must be one of: ${ENUMS.CATEGORY_TYPES.join(", ")}` },
  ]);
}

export function validateStatusTransition({ currentStatus, newStatus, technicianId, reason }) {
  const ALLOWED = {
    NEW:        ["IN_PROCESS", "BLOCKED"],
    IN_PROCESS: ["DONE", "BLOCKED"],
    BLOCKED:    ["IN_PROCESS"],
    DONE:       [],
  };

  const errors = [];

  if (!newStatus) {
    errors.push("status is required");
    return { ok: false, errors };
  }

  if (!ENUMS.STATUSES.includes(newStatus)) {
    errors.push(`status must be one of: ${ENUMS.STATUSES.join(", ")}`);
    return { ok: false, errors };
  }

  if (!ALLOWED[currentStatus].includes(newStatus)) {
    errors.push(`invalid transition: ${currentStatus} -> ${newStatus}`);
  }
  if (newStatus === "IN_PROCESS" && !technicianId) {
    errors.push("technicianId is required to move to IN_PROCESS");
  }
  if (newStatus === "BLOCKED" && !reason) {
    errors.push("reason is required when setting status to BLOCKED");
  }

  return { ok: errors.length === 0, errors };
}

// ---- building validators ----

export function validateCreateBuilding({ name, address }) {
  return validate([
    { condition: !name || name.trim().length < 2,    message: "name must be at least 2 characters" },
    { condition: !address || address.trim().length < 5, message: "address must be at least 5 characters" },
  ]);
}

// ---- category validators ----

export function validateCreateCategory({ name }) {
  return validate([
    { condition: !name || name.trim().length < 2,    message: "name must be at least 2 characters" },
  ]);
}
