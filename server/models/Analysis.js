const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    resumeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Resume',
        required: true,
    },
    jobDescription: {
        type: String,
        required: true,
    },
    atsScore: {
        type: Number,
        required: true,
    },
    matchPercentage: {
        type: Number,
        required: true,
    },
    matchedSkills: [String],
    missingSkills: [String],
    aiSuggestions: [String],
    rewrittenContent: {
        type: String, // Or structured object
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Analysis', analysisSchema);
