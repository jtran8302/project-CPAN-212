// announcement routes — building-wide notices posted by managers
// residents can view announcements for their building
// only managers can create and delete announcements

import { Router } from 'express';
import {
    getAllAnnouncements,
    getAnnouncementById,
    createAnnouncement,
    deleteAnnouncement
} from '../controllers/announcement.controller.js';

export const announcementRoutes = Router();

// GET /api/announcements
// returns all announcements — supports filter by buildingId
announcementRoutes.get('/', getAllAnnouncements);

// GET /api/announcements/:id
// returns one announcement
announcementRoutes.get('/:id', getAnnouncementById);

// POST /api/announcements
// creates a new announcement (manager only)
announcementRoutes.post('/', createAnnouncement);

// DELETE /api/announcements/:id
// removes an announcement (manager only)
announcementRoutes.delete('/:id', deleteAnnouncement);
