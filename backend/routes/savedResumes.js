import express from "express";
import Resume from "../models/Resume.js";

const router = express.Router();

// Get all saved resumes for a user
router.get("/", async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'guest';
        const resumes = await Resume.find({ userId }).sort({ createdAt: -1 });
        res.json(resumes);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

// Save a new resume
router.post("/", async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'guest';
        const { title, content, type } = req.body;

        if (!content) return res.status(400).json({ error: "Content is required" });

        const newResume = new Resume({
            userId,
            title: title || 'Untitled Resume',
            content,
            type: type || 'builder'
        });

        await newResume.save();

        res.json({
            success: true,
            id: newResume._id,
            message: "Resume saved successfully!"
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to save resume" });
    }
});

// Delete a saved resume
router.delete("/:id", async (req, res) => {
    try {
        const userId = req.headers['x-user-id'] || 'guest';
        const id = req.params.id;

        const result = await Resume.deleteOne({ _id: id, userId });

        if (result.deletedCount === 0) {
            return res.status(404).json({ error: "Resume not found or unauthorized" });
        }

        res.json({ success: true, message: "Resume deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to delete" });
    }
});

export default router;
