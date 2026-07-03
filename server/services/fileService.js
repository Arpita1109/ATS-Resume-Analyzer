const fs = require('fs');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');

const parseResume = async (filePath, mimeType) => {
    try {
        const dataBuffer = fs.readFileSync(filePath);

        if (mimeType === 'application/pdf') {
            const data = await pdf(dataBuffer);
            return data.text;
        } else if (
            mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
            mimeType === 'application/msword'
        ) {
            const result = await mammoth.extractRawText({ path: filePath });
            return result.value;
        } else {
            throw new Error('Unsupported file type');
        }
    } catch (error) {
        console.error('Error parsing file:', error);
        throw new Error('Failed to parse resume content');
    }
};

module.exports = { parseResume };
