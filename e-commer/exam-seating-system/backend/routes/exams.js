const express = require('express');
const { getAllExams, createExam, generateSeating, getSeating } = require('../controllers/examController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAllExams);
router.post('/', auth, createExam);
router.post('/:id/generate-seating', auth, generateSeating);
router.get('/:id/seating', auth, getSeating);

module.exports = router;