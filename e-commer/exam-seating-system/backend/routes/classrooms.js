const express = require('express');
const { getAllClassrooms, createClassroom, updateClassroom, deleteClassroom } = require('../controllers/classroomController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAllClassrooms);
router.post('/', auth, createClassroom);
router.put('/:id', auth, updateClassroom);
router.delete('/:id', auth, deleteClassroom);

module.exports = router;