import { WorkOrder } from '../models/workOrder.model.js';
import { logAudit } from '../utils/audit.js';

const ALLOWED_TRANSITIONS = {
    NEW:        ['IN_PROCESS', 'BLOCKED'],
    IN_PROCESS: ['DONE', 'BLOCKED'],
    BLOCKED:    ['IN_PROCESS'],
    DONE:       [],
};

// GET /api/work-orders
export const getAllWorkOrders = async (req, res, next) => {
    try {
        const filter = {};
        const { status, priority, category, residentId, technicianId } = req.query;

        if (status)        filter.status = status;
        if (priority)      filter.priority = priority;
        if (category)      filter.category = category;
        if (residentId)    filter.residentId = residentId;
        if (technicianId)  filter.technicianId = technicianId;

        const workOrders = await WorkOrder.find(filter).sort({ createdAt: -1 });
        res.json(workOrders);
    } catch (err) {
        next(err);
    }
};

// GET /api/work-orders/:id
export const getWorkOrderById = async (req, res, next) => {
    try {
        const wo = await WorkOrder.findById(req.params.id);
        if (!wo) return res.status(404).json({ error: 'Work order not found' });
        res.json(wo);
    } catch (err) {
        next(err);
    }
};

// POST /api/work-orders
export const createWorkOrder = async (req, res, next) => {
    try {
        const { title, description, unitId, residentId, priority, category } = req.body;

        if (!title || !description || !unitId || !residentId) {
            return res.status(400).json({ error: 'title, description, unitId, and residentId are required' });
        }

        const wo = new WorkOrder({
            title,
            description,
            unitId,
            residentId,
            priority,
            category,
            status: 'NEW',
            technicianId: null,
            completedAt: null,
        });

        await wo.save();
        res.status(201).json(wo);
    } catch (err) {
        next(err);
    }
};

// PUT /api/work-orders/:id
export const updateWorkOrder = async (req, res, next) => {
    try {
        const wo = await WorkOrder.findById(req.params.id);
        if (!wo) return res.status(404).json({ error: 'Work order not found' });

        const { title, description, priority, category } = req.body;

        if (title !== undefined)       wo.title = title;
        if (description !== undefined) wo.description = description;
        if (priority !== undefined)    wo.priority = priority;
        if (category !== undefined)    wo.category = category;

        await wo.save();
        res.json(wo);
    } catch (err) {
        next(err);
    }
};

// PATCH /api/work-orders/:id/status
export const updateWorkOrderStatus = async (req, res, next) => {
    try {
        const wo = await WorkOrder.findById(req.params.id);
        if (!wo) return res.status(404).json({ error: 'Work order not found' });

        const { status, reason, technicianId } = req.body;

        if (!status) {
            return res.status(400).json({ error: 'status is required' });
        }

        const allowed = ALLOWED_TRANSITIONS[wo.status];
        if (!allowed.includes(status)) {
            return res.status(409).json({
                error: `Invalid transition: ${wo.status} -> ${status}. Allowed from ${wo.status}: [${allowed.join(', ') || 'none'}]`
            });
        }

        // business rule: IN_PROCESS requires a technician
        if (status === 'IN_PROCESS') {
            const assignedTech = technicianId || wo.technicianId;
            if (!assignedTech) {
                return res.status(400).json({ error: 'A technicianId must be set before moving to IN_PROCESS' });
            }
            wo.technicianId = assignedTech;
        }

        // business rule: BLOCKED requires a reason
        if (status === 'BLOCKED' && !reason) {
            return res.status(400).json({ error: 'A reason is required when setting status to BLOCKED' });
        }

        // business rule: DONE sets completedAt automatically
        if (status === 'DONE') {
            wo.completedAt = new Date();
        }

        const oldStatus = wo.status;  // capture before changing

        wo.status = status;
        if (reason) wo.blockedReason = reason;

        await wo.save();

        // write audit entry — who changed what and when
        await logAudit({
            userId: req.user.id,
            workOrderId: wo._id,
            oldStatus,
            newStatus: status,
        });

        res.json(wo);
    } catch (err) {
        next(err);
    }
};

// PATCH /api/work-orders/:id/assign
export const assignTechnician = async (req, res, next) => {
    try {
        const wo = await WorkOrder.findById(req.params.id);
        if (!wo) return res.status(404).json({ error: 'Work order not found' });

        const { technicianId } = req.body;
        if (!technicianId) {
            return res.status(400).json({ error: 'technicianId is required' });
        }

        wo.technicianId = technicianId;
        await wo.save();
        res.json(wo);
    } catch (err) {
        next(err);
    }
};

// DELETE /api/work-orders/:id
export const deleteWorkOrder = async (req, res, next) => {
    try {
        const wo = await WorkOrder.findById(req.params.id);
        if (!wo) return res.status(404).json({ error: 'Work order not found' });

        if (wo.status === 'DONE') {
            return res.status(400).json({ error: 'Cannot delete a completed work order' });
        }

        await wo.deleteOne();
        res.status(204).end();
    } catch (err) {
        next(err);
    }
};
