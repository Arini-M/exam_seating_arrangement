const express = require('express');
const { body } = require('express-validator');
const { getClassrooms, createClassroom, updateClassroom, deleteClassroom } = require('../controllers/classroomController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

const classroomValidation = [
  body('roomNumber').notEmpty().withMessage('Room number is required'),
  body('floor').isInt({ min: 0 }).withMessage('Floor must be a positive number'),
  body('rows').isInt({ min: 1 }).withMessage('Rows must be at least 1'),
  body('columns').isInt({ min: 1 }).withMessage('Columns must be at least 1')
];

router.get('/', getClassrooms);
router.post('/', auth, classroomValidation, validate, createClassroom);
router.put('/:id', auth, classroomValidation, validate, updateClassroom);
router.delete('/:id', auth, deleteClassroom);

module.exports = router;