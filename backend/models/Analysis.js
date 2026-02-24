import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema({
    userId: {
        type: String, // Keeping as String for now to support 'guest' and easy transition
        required: true
    },
    jobRole: String,
    candidateName: String,
    atsScore: Number,
    jobMatchScore: Number,
    roleSuitability: String,
    summary: String,
    details: mongoose.Schema.Types.Mixed,
    timestamp: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const Analysis = mongoose.model('Analysis', analysisSchema);

export default Analysis;
