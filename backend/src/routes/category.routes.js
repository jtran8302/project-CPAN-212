// category routes — types of maintenance work
// e.g. plumbing, electrical, hvac, structural, etc.
// when creating a work order, the resident picks a category
// this helps managers assign the right technician
//
// simpler than other resources — just a name and description
// no update route needed, just create and delete

import { Router } from 'express';
import {
    getAllCategories,
    getCategoryById,
    createCategory,
    deleteCategory
} from '../controllers/category.controller.js';

export const categoryRoutes = Router();

// GET /api/categories
// returns all categories — used as dropdown options in the work order form
categoryRoutes.get('/', getAllCategories);

// GET /api/categories/:id
// returns one category
categoryRoutes.get('/:id', getCategoryById);

// POST /api/categories
// adds a new category type
categoryRoutes.post('/', createCategory);

// DELETE /api/categories/:id
// removes a category — should check if work orders are using it
categoryRoutes.delete('/:id', deleteCategory);
