const Resume = require('../models/Resume');
const Analysis = require('../models/Analysis');
const { parseResume } = require('../services/fileService');
const { calculateATSScore } = require('../services/scoringService');
const { analyzeResumeWithAI } = require('../services/aiService');

// @desc    Analyze resume against job description
// @route   POST /api/analyze
// @access  Private
const analyzeResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a resume file' });
        }

        const { jobDescription } = req.body;
        if (!jobDescription) {
            return res.status(400).json({ message: 'Please provide a job description' });
        }

        // 1. Parse File
        const resumeText = await parseResume(req.file.path, req.file.mimetype);

        // 2. Save Resume to DB
        const resume = await Resume.create({
            userId: req.user._id,
            fileName: req.file.originalname,
            extractedText: resumeText,
        });

        // 3. Calculate Scores
        const scores = calculateATSScore(resumeText, jobDescription);

        // 4. AI Analysis (Optional or Parallel)
        let aiResults = null;
        try {
            aiResults = await analyzeResumeWithAI(resumeText, jobDescription);
            // Attempt to parse if string contains JSON
            if (typeof aiResults === 'string' && (aiResults.trim().startsWith('{') || aiResults.trim().startsWith('['))) {
                try {
                    aiResults = JSON.parse(aiResults);
                } catch (e) {
                    // Keep as string if parse fails
                }
            }
        } catch (err) {
            console.error("AI Service Failed", err);
        }

        // 5. Save Analysis
        const analysis = await Analysis.create({
            userId: req.user._id,
            resumeId: resume._id,
            jobDescription,
            atsScore: scores.atsScore,
            matchPercentage: scores.matchPercentage,
            matchedSkills: scores.matchedSkills,
            missingSkills: scores.missingSkills,
            aiSuggestions: aiResults ? (aiResults.suggestions || [aiResults]) : [],
            rewrittenContent: aiResults ? (aiResults.summaryRewrite || "") : "",
        });

        res.status(200).json({
            success: true,
            data: {
                analysisId: analysis._id,
                scores,
                aiResults
            }
        });

    } catch (error) {
        console.error('=== ANALYZE ERROR ===');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        console.error('Error stack:', error.stack);
        res.status(500).json({ message: error.message || 'Server Error during analysis' });
    }
};

module.exports = { analyzeResume };
