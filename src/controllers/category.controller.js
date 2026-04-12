import { Category } from '../models/category.model.js';
import { WorkOrder } from '../models/workOrder.model.js';

// GET /api/categories
export const getAllCategories = async (req, res, next) => {
    try {
        const categories = await Category.find().sort({ name: 1 });
        res.json(categories);
    } catch (err) {
        next(err);
    }
};

// GET /api/categories/:id
export const getCategoryById = async (req, res, next) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) return res.status(404).json({ error: 'Category not found' });
        res.json(category);
    } catch (err) {
        next(err);
    }
};

// POST /api/categories
export const createCategory = async (req, res, next) => {
    try {
        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({ error: 'name is required' });
        }

        const existing = await Category.findOne({ name: name.toLowerCase() });
        if (existing) {
            return res.status(409).json({ error: 'Category already exists' });
        }

        const category = new Category({ name, description });
        await category.save();
        res.status(201).json(category);
    } catch (err) {
        next(err);
    }
};

// DELETE /api/categories/:id
export const deleteCategory = async (req, res, next) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) return res.status(404).json({ error: 'Category not found' });

        // check if any work orders reference this category first
        const linked = await WorkOrder.findOne({ category: category.name });
        if (linked) {
            return res.status(400).json({ error: 'Cannot delete category that is used by existing work orders' });
        }

        await category.deleteOne();
        res.status(204).end();
    } catch (err) {
        next(err);
    }
};
