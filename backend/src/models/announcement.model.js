import mongoose from 'mongoose';

const announcementSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 100
    },

    body: {
        type: String,
        required: true,
        trim: true,
        minlength: 5
    },

    buildingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Building',
        required: true
    },

    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

export const Announcement = mongoose.model('Announcement', announcementSchema);
