const express = require('express');
const { body } = require('express-validator');
const { getStudents, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

const studentValidation = [
  body('registerNumber').notEmpty().withMessage('Register number is required'),
  body('name').notEmpty().withMessage('Name is required'),
  body('department').notEmpty().withMessage('Department is required'),
  body('year').isInt({ min: 1, max: 4 }).withMessage('Year must be between 1 and 4'),
  body('subject').notEmpty().withMessage('Subject is required')
];

router.get('/', getStudents);
router.post('/', auth, studentValidation, validate, createStudent);
router.put('/:id', auth, studentValidation, validate, updateStudent);
router.delete('/:id', auth, deleteStudent);

module.exports = router;