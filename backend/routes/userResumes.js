import express from 'express';
import Resume from '../models/Resume.js';

const router = express.Router();

const localResumes = {};

// Save or Update Resume (Enterprise MongoDB Implementation)
router.post('/save', async (req, res) => {
    try {
        const { userId, resumeData } = req.body;
        const finalUserId = userId === 'guest' ? 'guest_local' : userId;
        const title = resumeData.personal?.fullName || 'My Resume';

        if (!global.isMongoConnected) {
            console.warn("⚠️ BUILDER: Mongo offline. Saving to memory.");
            localResumes[finalUserId] = resumeData;
            return res.json({ success: true, id: 'local_mem_id' });
        }

        const resume = await Resume.findOneAndUpdate(
            { userId: userId === 'guest' ? null : userId, type: 'builder' },
            {
                title,
                content: resumeData,
                userId: userId === 'guest' ? null : userId
            },
            { new: true, upsert: true }
        );

        res.json({ success: true, id: resume._id });
    } catch (err) {
        console.error("Resume Save Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// Get User's Latest Resume
router.get('/latest', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'guest';
        const finalUserId = userId === 'guest' ? 'guest_local' : userId;

        if (!global.isMongoConnected) {
            return res.json({ content: localResumes[finalUserId] || null });
        }

        const query = userId === 'guest' ? { userId: null } : { userId };
        const resume = await Resume.findOne({ ...query, type: 'builder' }).sort({ updatedAt: -1 });

        res.json(resume || { content: null });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
