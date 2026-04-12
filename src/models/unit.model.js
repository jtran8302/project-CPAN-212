import mongoose from 'mongoose';

const unitSchema = new mongoose.Schema({
    unitNumber: {
        type: String,
        required: true,
        trim: true
    },
    buildingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Building',
        required: true
    },
    floor: {
        type: Number,
        default: null
    },
    residentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export const Unit = mongoose.model('Unit', unitSchema);
