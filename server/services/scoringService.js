const natural = require('natural');
const tokenizer = new natural.WordTokenizer();
const TfIdf = natural.TfIdf;

const calculateCosineSimilarity = (text1, text2) => {
    const tfidf = new TfIdf();
    tfidf.addDocument(text1);
    tfidf.addDocument(text2);

    // Get vector representation for both documents
    const terms = new Set();
    tfidf.documents.forEach(doc => {
        Object.keys(doc).forEach(term => terms.add(term));
    });

    const vector1 = [];
    const vector2 = [];

    terms.forEach(term => {
        vector1.push(tfidf.tfidf(term, 0));
        vector2.push(tfidf.tfidf(term, 1));
    });

    // Calculate cosine similarity
    let dotProduct = 0;
    let magnitude1 = 0;
    let magnitude2 = 0;

    for (let i = 0; i < vector1.length; i++) {
        dotProduct += vector1[i] * vector2[i];
        magnitude1 += vector1[i] * vector1[i];
        magnitude2 += vector2[i] * vector2[i];
    }

    magnitude1 = Math.sqrt(magnitude1);
    magnitude2 = Math.sqrt(magnitude2);

    if (magnitude1 && magnitude2) {
        return (dotProduct / (magnitude1 * magnitude2)) * 100;
    } else {
        return 0;
    }
};


const calculateATSScore = (resumeText, jobDescription) => {
    const resumeTokens = tokenizer.tokenize(resumeText.toLowerCase());
    const jobTokens = tokenizer.tokenize(jobDescription.toLowerCase());

    // 1. Keyword Match
    const jobKeywords = new Set(jobTokens.filter(t => t.length > 3)); // Filter common words roughly
    let matchedKeywords = 0;
    const matchedSkills = [];
    const missingSkills = [];

    jobKeywords.forEach(keyword => {
        if (resumeTokens.includes(keyword)) {
            matchedKeywords++;
            matchedSkills.push(keyword);
        } else {
            missingSkills.push(keyword);
        }
    });

    const keywordMatchScore = (matchedKeywords / jobKeywords.size) * 100 || 0;

    // 2. Cosine Similarity (Contextual Match)
    const cosineScore = calculateCosineSimilarity(resumeText, jobDescription);

    // 3. Final Weighted Score
    // Weights: Keyword (40%), Cosine/Context (40%), Formatting/Experience (20% - simplified here)
    const finalScore = (0.4 * keywordMatchScore) + (0.4 * cosineScore) + 20; // Base 20 for formatting

    return {
        atsScore: Math.round(Math.min(finalScore, 100)),
        matchPercentage: Math.round(cosineScore),
        matchedSkills: [...new Set(matchedSkills)].slice(0, 10), // Limit top 10
        missingSkills: [...new Set(missingSkills)].slice(0, 10), // Limit top 10
    };
};

module.exports = { calculateATSScore };
