const express = require('express');
const { body } = require('express-validator');
const { getExams, createExam, generateSeating, getSeatingArrangement } = require('../controllers/examController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

const examValidation = [
  body('subject').notEmpty().withMessage('Subject is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('duration').isInt({ min: 30 }).withMessage('Duration must be at least 30 minutes'),
  body('students').isArray({ min: 1 }).withMessage('At least one student is required'),
  body('classrooms').isArray({ min: 1 }).withMessage('At least one classroom is required')
];

router.get('/', getExams);
router.post('/', auth, examValidation, validate, createExam);
router.post('/:examId/generate-seating', auth, generateSeating);
// Regenerate seating endpoint (admin)
router.post('/:examId/regenerate-seating', auth, generateSeating);
router.get('/:examId/seating', getSeatingArrangement);

module.exports = router;