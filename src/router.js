// central router — connects each resource to its route file
// this is where we register all the endpoints for the app
// each route file handles one resource (work orders, users, etc.)
// adding a new resource later = create a route file and add one line here

import { Router } from 'express';
import { workOrderRoutes } from './routes/workOrder.routes.js';
import { userRoutes } from './routes/user.routes.js';
import { buildingRoutes } from './routes/building.routes.js';
import { unitRoutes } from './routes/unit.routes.js';
import { categoryRoutes } from './routes/category.routes.js';
import { announcementRoutes } from './routes/announcement.routes.js';
import { protect } from './middleware/auth.middleware.js';

export const router = Router();

// each line below maps a url prefix to a route file
// e.g. /api/work-orders/* is handled by workOrder.routes.js

router.use('/work-orders',   protect, workOrderRoutes);   // core feature — maintenance requests
router.use('/users',         protect, userRoutes);         // residents, managers, technicians
router.use('/buildings',     protect, buildingRoutes);     // condo buildings in the system
router.use('/units',         protect, unitRoutes);         // individual units inside buildings
router.use('/categories',    protect, categoryRoutes);     // types of maintenance (plumbing, electrical, etc.)
router.use('/announcements', protect, announcementRoutes); // building-wide notices
