const Exam = require('../models/Exam');
const Student = require('../models/Student');
const Classroom = require('../models/Classroom');

const getAllExams = async (req, res) => {
  try {
    const exams = await Exam.find()
      .populate('students', 'name registerNumber department')
      .populate('classrooms', 'roomNumber floor totalSeats');
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createExam = async (req, res) => {
  try {
    const exam = new Exam(req.body);
    await exam.save();
    res.status(201).json(exam);
  } catch (error) {
    res.status(400).json({ message: 'Error creating exam', error: error.message });
  }
};

const generateSeating = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id)
      .populate('students')
      .populate('classrooms');
    
    if (!exam) return res.status(404).json({ message: 'Exam not found' });

    const students = exam.students;
    const classrooms = exam.classrooms;
    const seatingArrangement = [];

    let studentIndex = 0;
    
    for (const classroom of classrooms) {
      for (let row = 1; row <= classroom.rows; row++) {
        for (let col = 1; col <= classroom.columns; col++) {
          if (studentIndex < students.length) {
            seatingArrangement.push({
              student: students[studentIndex]._id,
              classroom: classroom._id,
              row: row,
              column: col,
              seatNumber: `${classroom.roomNumber}-R${row}C${col}`
            });
            studentIndex++;
          }
        }
      }
    }

    exam.seatingArrangement = seatingArrangement;
    exam.status = 'scheduled';
    await exam.save();

    res.json({ message: 'Seating arrangement generated successfully', exam });
  } catch (error) {
    res.status(500).json({ message: 'Error generating seating', error: error.message });
  }
};

const getSeating = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id)
      .populate('seatingArrangement.student', 'name registerNumber department')
      .populate('seatingArrangement.classroom', 'roomNumber floor');
    
    if (!exam) return res.status(404).json({ message: 'Exam not found' });
    res.json(exam.seatingArrangement);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getAllExams, createExam, generateSeating, getSeating };