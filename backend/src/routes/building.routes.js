// building routes — manages the condo buildings
// each building has a name, address, number of floors, and a manager
// buildings contain units, and units are where work orders happen
//
// this is one of the supporting resources — not as complex as work orders
// but needed because work orders are tied to specific units in specific buildings

import { Router } from 'express';
import {
    getAllBuildings,
    getBuildingById,
    createBuilding,
    updateBuilding,
    deleteBuilding
} from '../controllers/building.controller.js';

export const buildingRoutes = Router();

// GET /api/buildings
// returns all buildings — used in dropdowns and admin views
buildingRoutes.get('/', getAllBuildings);

// GET /api/buildings/:id
// returns one building with its details
buildingRoutes.get('/:id', getBuildingById);

// POST /api/buildings
// registers a new building in the system
buildingRoutes.post('/', createBuilding);

// PUT /api/buildings/:id
// updates building info like address or manager assignment
buildingRoutes.put('/:id', updateBuilding);

// DELETE /api/buildings/:id
// removes a building — should be careful about existing units and work orders
buildingRoutes.delete('/:id', deleteBuilding);
