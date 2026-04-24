import mongoose from 'mongoose';

const Unit = mongoose.models.Unit || mongoose.model('Unit', new mongoose.Schema({
    unitNumber: String,
    buildingId: mongoose.Schema.Types.ObjectId,
    floor: { type: Number, default: null },
    residentId: { type: mongoose.Schema.Types.ObjectId, default: null },
    createdAt: { type: Date, default: Date.now }
}));

const WorkOrder = mongoose.models.WorkOrder || mongoose.model('WorkOrder', new mongoose.Schema({ unitId: mongoose.Schema.Types.ObjectId }));

export async function getAllUnits(req, res, next) {
    try {
        const filter = {};
        if (req.query.buildingId) filter.buildingId = req.query.buildingId;
        const units = await Unit.find(filter);
        res.json(units);
    } catch (err) { next(err); }
}

export async function getUnitById(req, res, next) {
    try {
        const unit = await Unit.findById(req.params.id);
        if (!unit) return res.status(404).json({ error: 'Unit not found' });
        res.json(unit);
    } catch (err) { next(err); }
}

export async function createUnit(req, res, next) {
    try {
        const { unitNumber, buildingId, floor = null, residentId = null } = req.body;
        if (!unitNumber || !buildingId) {
            return res.status(400).json({ error: 'unitNumber and buildingId are required' });
        }
        const dup = await Unit.findOne({ buildingId, unitNumber });
        if (dup) return res.status(409).json({ error: 'Unit number already exists in this building' });

        const unit = await Unit.create({ unitNumber, buildingId, floor, residentId });
        res.status(201).json(unit);
    } catch (err) { next(err); }
}

export async function updateUnit(req, res, next) {
    try {
        const { unitNumber, buildingId, floor, residentId } = req.body;
        const unit = await Unit.findById(req.params.id);
        if (!unit) return res.status(404).json({ error: 'Unit not found' });

        if (unitNumber || buildingId) {
            const dup = await Unit.findOne({
                _id: { $ne: req.params.id },
                buildingId: buildingId || unit.buildingId,
                unitNumber: unitNumber || unit.unitNumber
            });
            if (dup) return res.status(409).json({ error: 'Another unit with that number exists in the building' });
        }

        if (unitNumber !== undefined) unit.unitNumber = unitNumber;
        if (buildingId !== undefined) unit.buildingId = buildingId;
        if (floor !== undefined) unit.floor = floor;
        if (residentId !== undefined) unit.residentId = residentId;

        await unit.save();
        res.json(unit);
    } catch (err) { next(err); }
}

export async function deleteUnit(req, res, next) {
    try {
        const unit = await Unit.findById(req.params.id);
        if (!unit) return res.status(404).json({ error: 'Unit not found' });

        const linked = await WorkOrder.findOne({ unitId: req.params.id });
        if (linked) return res.status(400).json({ error: 'Cannot delete unit with existing work orders' });

        await unit.deleteOne();
        res.status(204).end();
    } catch (err) { next(err); }
}