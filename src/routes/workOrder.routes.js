// work order routes — this is the main feature of the app
// a work order is a maintenance request from a resident
// e.g. "my kitchen faucet is leaking" or "hallway light is broken"
//
// work orders go through a lifecycle: NEW -> IN_PROCESS -> DONE
// they can also be BLOCKED if something is preventing progress
// the exact transition rules will be defined in phase 2
//
// this is the most complex resource because it connects to
// users (who submitted it, who's fixing it), units (where the issue is),
// and categories (what type of issue)

import { Router } from 'express';
import {
    getAllWorkOrders,
    getWorkOrderById,
    createWorkOrder,
    updateWorkOrder,
    updateWorkOrderStatus,
    assignTechnician,
    deleteWorkOrder
} from '../controllers/workOrder.controller.js';

export const workOrderRoutes = Router();

// GET /api/work-orders
// returns all work orders in the system
// will support filters so managers can view by status, technicians by assignment, etc.
// e.g. GET /api/work-orders?status=NEW&priority=HIGH
workOrderRoutes.get('/', getAllWorkOrders);

// GET /api/work-orders/:id
// returns one work order with all its details
// used on the detail page to show full info + allow status updates
workOrderRoutes.get('/:id', getWorkOrderById);

// POST /api/work-orders
// creates a new maintenance request
// this is what residents use to report an issue
// the frontend form will send title, description, unitId, priority, category
workOrderRoutes.post('/', createWorkOrder);

// PUT /api/work-orders/:id
// updates work order details like title, description, priority
// this is NOT for changing status — that has its own route below
workOrderRoutes.put('/:id', updateWorkOrder);

// PATCH /api/work-orders/:id/status
// changes the status of a work order
// separate from PUT because status changes have business rules
// e.g. can't go from DONE back to NEW, BLOCKED needs a reason
workOrderRoutes.patch('/:id/status', updateWorkOrderStatus);

// PATCH /api/work-orders/:id/assign
// assigns a technician to a work order
workOrderRoutes.patch('/:id/assign', assignTechnician);

// DELETE /api/work-orders/:id
// removes a work order from the system
// probably should not allow deleting completed (DONE) orders
workOrderRoutes.delete('/:id', deleteWorkOrder);
