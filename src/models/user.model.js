import mongoose from 'mongoose';
import crypto from 'crypto';

const userSchema = new mongoose.Schema({

    name:{
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlenght: 100
    },

    email:{
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },

    password:{
        type: String,
        required: true,
        minlength: 6
    },

    role:{
        type: String,
        required: true,
        enum: ['resident', 'manager', 'technician'],
        default: 'resident'
    },

    phone:{
        type: String,
        required: true
    },

    unitId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Unit',
        default: null
    },

    createdAt:{
        type: Date,
        default: Date.now
    }

});

// hash password
userSchema.pre('save', async function() {
    if (!this.isModified('password')) return;
    this.password = crypto
        .createHash('sha256')
        .update(this.password)
        .digest('hex');
});

export const User = mongoose.model('User', userSchema);