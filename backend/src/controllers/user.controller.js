import { User } from '../models/user.model.js';

// GET /api/users
export const getAllUsers = async (req, res, next) => {
    try {
        const { role } = req.query;
        const filter = {};

        if (role) filter.role = role;

        const users = await User.find(filter).select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        next(err);
    }
};

// GET /api/users/:id
export const getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    } catch (err) {
        next(err);
    }
};

// PUT /api/users/:id
export const updateUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ error: 'User not found' });

        const { name, email, phone, role } = req.body;

        if (name !== undefined)  user.name = name;
        if (email !== undefined) user.email = email;
        if (phone !== undefined) user.phone = phone;
        if (role !== undefined)  user.role = role;

        await user.save();

        const { password: _, ...safe } = user.toObject();
        res.json(safe);
    } catch (err) {
        next(err);
    }
};

// DELETE /api/users/:id
export const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ error: 'User not found' });

        await user.deleteOne();
        res.status(204).end();
    } catch (err) {
        next(err);
    }
};
