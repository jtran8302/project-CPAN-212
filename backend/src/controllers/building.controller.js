import { Building } from '../models/building.model.js';
import { Unit } from '../models/unit.model.js';
import { WorkOrder } from '../models/workOrder.model.js';

// GET /api/buildings
export const getAllBuildings = async (req, res, next) => {
    try {
        const buildings = await Building.find().sort({ createdAt: -1 });
        res.json(buildings);
    } catch (err) {
        next(err);
    }
};

// GET /api/buildings/:id
export const getBuildingById = async (req, res, next) => {
    try {
        const building = await Building.findById(req.params.id);
        if (!building) return res.status(404).json({ error: 'Building not found' });
        res.json(building);
    } catch (err) {
        next(err);
    }
};

// POST /api/buildings
export const createBuilding = async (req, res, next) => {
    try {
        const { name, address, floors, managerId } = req.body;

        if (!name || !address) {
            return res.status(400).json({ error: 'name and address are required' });
        }

        const building = new Building({ name, address, floors, managerId });
        await building.save();
        res.status(201).json(building);
    } catch (err) {
        next(err);
    }
};

// PUT /api/buildings/:id
export const updateBuilding = async (req, res, next) => {
    try {
        const building = await Building.findById(req.params.id);
        if (!building) return res.status(404).json({ error: 'Building not found' });

        const { name, address, floors, managerId } = req.body;

        if (name !== undefined)      building.name = name;
        if (address !== undefined)   building.address = address;
        if (floors !== undefined)    building.floors = floors;
        if (managerId !== undefined) building.managerId = managerId;

        await building.save();
        res.json(building);
    } catch (err) {
        next(err);
    }
};

// DELETE /api/buildings/:id
export const deleteBuilding = async (req, res, next) => {
    try {
        const building = await Building.findById(req.params.id);
        if (!building) return res.status(404).json({ error: 'Building not found' });

        // check if building still has active units
        const activeUnits = await Unit.findOne({ buildingId: req.params.id });
        if (activeUnits) {
            return res.status(400).json({ error: 'Cannot delete building that still has units' });
        }

        await building.deleteOne();
        res.status(204).end();
    } catch (err) {
        next(err);
    }
};
