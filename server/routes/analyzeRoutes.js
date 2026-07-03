const express = require('express');
const router = express.Router();
const { analyzeResume } = require('../controllers/analyzeController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.post('/', protect, upload.single('resume'), analyzeResume);

module.exports = router;
