import { randomUUID } from "crypto";
import { PATHS } from "../config.js";
import { readData, writeData } from "../utils/fileStore.js";

async function loadUnits() {
  return await readData(PATHS.UNITS);
}

async function saveUnits(units) {
  await writeData(PATHS.UNITS, units);
}

export async function getAllUnits(req, res, next) {
  try {
    let units = await loadUnits();
    const { buildingId } = req.query;
    if (buildingId) {
      units = units.filter((u) => u.buildingId === buildingId);
    }
    res.json(units);
  } catch (err) {
    next(err);
  }
}

export async function getUnitById(req, res, next) {
  try {
    const units = await loadUnits();
    const unit = units.find((u) => u.id === req.params.id);
    if (!unit) return res.status(404).json({ error: "Unit not found" });
    res.json(unit);
  } catch (err) {
    next(err);
  }
}

export async function createUnit(req, res, next) {
  try {
    const { unitNumber, buildingId, floor = null, residentId = null } = req.body;
    if (!unitNumber || !buildingId) {
      return res
        .status(400)
        .json({ error: "unitNumber and buildingId are required" });
    }

    const units = await loadUnits();
    const dup = units.find(
      (u) => u.buildingId === buildingId && u.unitNumber === unitNumber
    );
    if (dup) {
      return res
        .status(409)
        .json({ error: "Unit number already exists in this building" });
    }

    const newUnit = {
      id: randomUUID(),
      unitNumber,
      buildingId,
      floor,
      residentId,
      createdAt: new Date().toISOString(),
    };

    units.push(newUnit);
    await saveUnits(units);

    res.status(201).json(newUnit);
  } catch (err) {
    next(err);
  }
}

export async function updateUnit(req, res, next) {
  try {
    const units = await loadUnits();
    const idx = units.findIndex((u) => u.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: "Unit not found" });
    }

    const { unitNumber, buildingId, floor, residentId } = req.body;
    if (unitNumber || buildingId) {
      const other = units.find(
        (u) =>
          u.id !== req.params.id &&
          u.buildingId === (buildingId || units[idx].buildingId) &&
          u.unitNumber === (unitNumber || units[idx].unitNumber)
      );
      if (other) {
        return res
          .status(409)
          .json({ error: "Another unit with that number exists in the building" });
      }
    }

    if (unitNumber !== undefined) units[idx].unitNumber = unitNumber;
    if (buildingId !== undefined) units[idx].buildingId = buildingId;
    if (floor !== undefined) units[idx].floor = floor;
    if (residentId !== undefined) units[idx].residentId = residentId;

    await saveUnits(units);
    res.json(units[idx]);
  } catch (err) {
    next(err);
  }
}

export async function deleteUnit(req, res, next) {
  try {
    const units = await loadUnits();
    const idx = units.findIndex((u) => u.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: "Unit not found" });
    }

    const workOrders = await readData(PATHS.WORK_ORDERS);
    const linked = workOrders.find((wo) => wo.unitId === req.params.id);
    if (linked) {
      return res
        .status(400)
        .json({ error: "Cannot delete unit with existing work orders" });
    }

    units.splice(idx, 1);
    await saveUnits(units);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}
