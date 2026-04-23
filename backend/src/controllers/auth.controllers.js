import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { User } from '../models/user.model.js';

const hashPassword = (password) =>
    crypto.createHash('sha256').update(password).digest('hex');


// POST /api/auth/register
export const register = async (req, res, next) => {
    try {
        const { name, email, password, role, phone, unitId } = req.body;

        const existing = await User.findOne( {email });
        if (existing) {
            return res.status(409).json({ error: 'Email already in use!' });

        }

        const user = new User({ name, email, password, role, phone, unitId });
        await user.save(); // pre(save) will hash password here

        res.status(201).json( {message: 'User registered successfully!' });

    } catch (error) {
        next(error);    
    }      
};

// POST api/auth/login
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json( {error: 'Invalid Credentials'} );
        }

        const hashed = hashPassword(password);
        if (hashed !== user.password){
            return res.status(401).json( {error: 'Invalid Credentials'} );
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(200).json({ token, role: user.role});
    } catch (error) {
        next(error);
    }
};
