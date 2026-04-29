const Exam = require('../models/Exam');
const Student = require('../models/Student');
const Classroom = require('../models/Classroom');

const getExams = async (req, res) => {
  try {
    const exams = await Exam.find()
      .populate('students', 'name registerNumber department')
      .populate('classrooms', 'roomNumber floor totalSeats')
      .sort({ date: -1 });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createExam = async (req, res) => {
  try {
    console.log('Creating exam with data:', req.body);
    const exam = await Exam.create(req.body);
    await exam.populate('students', 'name registerNumber department');
    await exam.populate('classrooms', 'roomNumber floor totalSeats');
    res.status(201).json(exam);
  } catch (error) {
    console.error('Error creating exam:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const generateSeating = async (req, res) => {
  try {
    const { examId } = req.params;
    console.log('Generating seating for exam:', examId);
    const exam = await Exam.findById(examId)
      .populate('students')
      .populate('classrooms');

    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    console.log('Found exam with', exam.students.length, 'students and', exam.classrooms.length, 'classrooms');
    const seatingArrangement = generateSeatingArrangement(exam.students, exam.classrooms);
    
    exam.seatingArrangement = seatingArrangement;
    await exam.save();

    res.json({ message: 'Seating arrangement generated successfully', seatingArrangement });
  } catch (error) {
    console.error('Error generating seating:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const generateSeatingArrangement = (students, classrooms) => {
  // Shuffle students randomly
  const shuffledStudents = [...students].sort(() => Math.random() - 0.5);
  
  // Group students by department
  const departmentGroups = {};
  shuffledStudents.forEach(student => {
    if (!departmentGroups[student.department]) {
      departmentGroups[student.department] = [];
    }
    departmentGroups[student.department].push(student);
  });

  const seatingArrangement = [];
  let studentIndex = 0;
  const totalStudents = shuffledStudents.length;

  for (const classroom of classrooms) {
    if (studentIndex >= totalStudents) break;

    const classroomSeating = {
      classroom: classroom._id,
      seats: []
    };

    // Create seat matrix
    const seatMatrix = Array(classroom.rows).fill(null).map(() => Array(classroom.columns).fill(null));
    
    // Fill seats ensuring no adjacent students from same department
    for (let row = 0; row < classroom.rows && studentIndex < totalStudents; row++) {
      for (let col = 0; col < classroom.columns && studentIndex < totalStudents; col++) {
        const currentStudent = shuffledStudents[studentIndex];
        
        // Check if placement is valid (no adjacent same department)
        if (isValidPlacement(seatMatrix, row, col, currentStudent.department, classroom.rows, classroom.columns)) {
          seatMatrix[row][col] = currentStudent;
          classroomSeating.seats.push({
            row: row + 1,
            column: col + 1,
            student: currentStudent._id
          });
          studentIndex++;
        } else {
          // Try to find next valid student
          let found = false;
          for (let i = studentIndex + 1; i < totalStudents; i++) {
            const nextStudent = shuffledStudents[i];
            if (isValidPlacement(seatMatrix, row, col, nextStudent.department, classroom.rows, classroom.columns)) {
              seatMatrix[row][col] = nextStudent;
              classroomSeating.seats.push({
                row: row + 1,
                column: col + 1,
                student: nextStudent._id
              });
              // Swap students
              [shuffledStudents[studentIndex], shuffledStudents[i]] = [shuffledStudents[i], shuffledStudents[studentIndex]];
              studentIndex++;
              found = true;
              break;
            }
          }
          if (!found) {
            // If no valid student found, place current student anyway
            seatMatrix[row][col] = currentStudent;
            classroomSeating.seats.push({
              row: row + 1,
              column: col + 1,
              student: currentStudent._id
            });
            studentIndex++;
          }
        }
      }
    }

    seatingArrangement.push(classroomSeating);
  }

  return seatingArrangement;
};

const isValidPlacement = (seatMatrix, row, col, department, totalRows, totalCols) => {
  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // up, down, left, right
  
  for (const [dr, dc] of directions) {
    const newRow = row + dr;
    const newCol = col + dc;
    
    if (newRow >= 0 && newRow < totalRows && newCol >= 0 && newCol < totalCols) {
      const adjacentStudent = seatMatrix[newRow][newCol];
      if (adjacentStudent && adjacentStudent.department === department) {
        return false;
      }
    }
  }
  return true;
};

const getSeatingArrangement = async (req, res) => {
  try {
    const { examId } = req.params;
    const exam = await Exam.findById(examId)
      .populate({
        path: 'seatingArrangement.classroom',
        select: 'roomNumber floor rows columns totalSeats'
      })
      .populate({
        path: 'seatingArrangement.seats.student',
        select: 'name registerNumber department'
      });

    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    if (!exam.seatingArrangement || exam.seatingArrangement.length === 0) {
      return res.status(400).json({ message: 'Seating arrangement not generated yet. Please generate seating first.' });
    }

    res.json(exam.seatingArrangement);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getExams, createExam, generateSeating, getSeatingArrangement };