const { generateAIResponse } = require('../utils/openai');

const analyzeResumeWithAI = async (resumeText, jobDescription) => {
    const prompt = `
    Act as an expert ATS system and recruiter. Analyze the following resume against the job description.
    
    Resume:
    ${resumeText.substring(0, 3000)}... (truncated for token limit)
    
    Job Description:
    ${jobDescription.substring(0, 1000)}...
    
    Provide the following in JSON format:
    1. "suggestions": List of 3-5 specific improvements.
    2. "summaryRewrite": A better professional summary tailored to the job.
    3. "weaknesses": List of 2-3 critical gaps.
  `;

    try {
        const aiResponse = await generateAIResponse(prompt);
        // Parse JSON from text if necessary (OpenAI sometimes returns markdown text)
        // For now returning raw text or attempting to parse if structured
        return aiResponse;
    } catch (error) {
        console.error("AI Analysis Error:", error);
        return null;
    }
};

module.exports = { analyzeResumeWithAI };
