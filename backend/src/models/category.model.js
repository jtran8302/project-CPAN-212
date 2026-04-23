import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        enum: ['plumbing', 'electrical', 'hvac', 'appliance', 'structural', 'other'],
        unique: true
    },

    description: {
        type: String,
        trim: true,
        default: null
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

export const Category = mongoose.model('Category', categorySchema);
