const Classroom = require('../models/Classroom');

const getClassrooms = async (req, res) => {
  try {
    const classrooms = await Classroom.find().sort({ roomNumber: 1 });
    res.json(classrooms);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createClassroom = async (req, res) => {
  try {
    const { rows, columns } = req.body;
    const totalSeats = rows * columns;
    
    const classroom = await Classroom.create({
      ...req.body,
      totalSeats
    });
    res.status(201).json(classroom);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Room number already exists' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateClassroom = async (req, res) => {
  try {
    const { rows, columns } = req.body;
    const totalSeats = rows * columns;
    
    const classroom = await Classroom.findByIdAndUpdate(
      req.params.id,
      { ...req.body, totalSeats },
      { new: true }
    );
    if (!classroom) {
      return res.status(404).json({ message: 'Classroom not found' });
    }
    res.json(classroom);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteClassroom = async (req, res) => {
  try {
    const classroom = await Classroom.findByIdAndDelete(req.params.id);
    if (!classroom) {
      return res.status(404).json({ message: 'Classroom not found' });
    }
    res.json({ message: 'Classroom deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getClassrooms, createClassroom, updateClassroom, deleteClassroom };