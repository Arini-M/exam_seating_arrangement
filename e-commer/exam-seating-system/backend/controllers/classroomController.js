const Classroom = require('../models/Classroom');

const getAllClassrooms = async (req, res) => {
  try {
    const classrooms = await Classroom.find();
    res.json(classrooms);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createClassroom = async (req, res) => {
  try {
    const { roomNumber, floor, rows, columns } = req.body;
    const classroom = new Classroom({
      roomNumber,
      floor,
      rows,
      columns,
      totalSeats: rows * columns
    });
    await classroom.save();
    res.status(201).json(classroom);
  } catch (error) {
    res.status(400).json({ message: 'Error creating classroom', error: error.message });
  }
};

const updateClassroom = async (req, res) => {
  try {
    const { rows, columns } = req.body;
    if (rows && columns) req.body.totalSeats = rows * columns;
    
    const classroom = await Classroom.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!classroom) return res.status(404).json({ message: 'Classroom not found' });
    res.json(classroom);
  } catch (error) {
    res.status(400).json({ message: 'Error updating classroom', error: error.message });
  }
};

const deleteClassroom = async (req, res) => {
  try {
    const classroom = await Classroom.findByIdAndDelete(req.params.id);
    if (!classroom) return res.status(404).json({ message: 'Classroom not found' });
    res.json({ message: 'Classroom deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting classroom', error: error.message });
  }
};

module.exports = { getAllClassrooms, createClassroom, updateClassroom, deleteClassroom };