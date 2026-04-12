import mongoose from 'mongoose';

const buildingSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 100
    },

    address: {
        type: String,
        required: true,
        trim: true,
        minlength: 5
    },

    floors: {
        type: Number,
        default: null
    },

    managerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

export const Building = mongoose.model('Building', buildingSchema);
