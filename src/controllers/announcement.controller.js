import { Announcement } from '../models/announcement.model.js';

// GET /api/announcements
export const getAllAnnouncements = async (req, res, next) => {
    try {
        const filter = {};
        const { buildingId } = req.query;
        if (buildingId) filter.buildingId = buildingId;

        const announcements = await Announcement.find(filter).sort({ createdAt: -1 });
        res.json(announcements);
    } catch (err) {
        next(err);
    }
};

// GET /api/announcements/:id
export const getAnnouncementById = async (req, res, next) => {
    try {
        const announcement = await Announcement.findById(req.params.id);
        if (!announcement) return res.status(404).json({ error: 'Announcement not found' });
        res.json(announcement);
    } catch (err) {
        next(err);
    }
};

// POST /api/announcements
export const createAnnouncement = async (req, res, next) => {
    try {
        const { title, body, buildingId } = req.body;

        if (!title || !body || !buildingId) {
            return res.status(400).json({ error: 'title, body, and buildingId are required' });
        }

        // only managers can post announcements
        if (req.user.role !== 'manager') {
            return res.status(403).json({ error: 'Only managers can post announcements' });
        }

        const announcement = new Announcement({
            title,
            body,
            buildingId,
            postedBy: req.user.id,
        });

        await announcement.save();
        res.status(201).json(announcement);
    } catch (err) {
        next(err);
    }
};

// DELETE /api/announcements/:id
export const deleteAnnouncement = async (req, res, next) => {
    try {
        const announcement = await Announcement.findById(req.params.id);
        if (!announcement) return res.status(404).json({ error: 'Announcement not found' });

        if (req.user.role !== 'manager') {
            return res.status(403).json({ error: 'Only managers can delete announcements' });
        }

        await announcement.deleteOne();
        res.status(204).end();
    } catch (err) {
        next(err);
    }
};
