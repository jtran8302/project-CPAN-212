// user routes — manages the people in the system
// there are 3 roles: resident (submits requests), manager (assigns work),
// technician (does the repairs)
//
// in phase 2, users will also be tied to authentication (login/register)
// and role-based access control (who can do what)

import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';
import { requireRole } from '../middleware/auth.middleware.js';

export const userRoutes = Router();

// GET /api/users
// returns all users — managers need this to see available technicians
// will support filtering by role, e.g. GET /api/users?role=technician
userRoutes.get('/', requireRole('manager'), userController.getAllUsers);

// GET /api/users/:id
// returns one user's profile info
// used to display who submitted a work order, who's assigned, etc.
userRoutes.get('/:id', userController.getUserById);

// PUT /api/users/:id
// updates user profile info
userRoutes.put('/:id', userController.updateUser);

// DELETE /api/users/:id
// removes a user from the system
userRoutes.delete('/:id', requireRole('manager'), userController.deleteUser);
