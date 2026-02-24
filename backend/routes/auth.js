import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// @route   POST /api/auth/signup
router.post('/signup', async (req, res) => {
    try {
        const { email, password, name } = req.body;

        if (!global.isMongoConnected) {
            console.warn("⚠️ AUTH: Mongo offline. Using local simulated user.");
            return res.status(201).json({
                id: 'local_user_' + Date.now(),
                name: name || 'Local Professional',
                email: email,
                plan: 'Elite'
            });
        }

        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ error: 'User already exists' });
        }

        user = new User({ email, password, name });
        await user.save();

        res.status(201).json({
            id: user._id,
            name: user.name,
            email: user.email,
            plan: user.plan
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!global.isMongoConnected) {
            console.warn("⚠️ AUTH: Mongo offline. Simulating login.");
            return res.json({
                id: 'local_user_session',
                name: email.split('@')[0],
                email: email,
                plan: 'Elite'
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        res.json({
            id: user._id,
            name: user.name,
            email: user.email,
            plan: user.plan
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

export default router;
