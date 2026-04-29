const express = require('express');
const { getAllStudents, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAllStudents);
router.post('/', auth, createStudent);
router.put('/:id', auth, updateStudent);
router.delete('/:id', auth, deleteStudent);

module.exports = router;