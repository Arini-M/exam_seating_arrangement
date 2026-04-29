require('dotenv').config();
const fs = require('fs');
const path = require('path');
const connectDB = require('../config/database');
// Ensure models are registered for populates
const Exam = require('../models/Exam');
require('../models/Student');
require('../models/Classroom');
require('../models/User');

const backupDir = path.join(__dirname, '..', 'backups');
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

const isValidPlacement = (seatMatrix, row, col, department, totalRows, totalCols) => {
  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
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

const generateSeatingArrangement = (students, classrooms) => {
  const shuffledStudents = [...students].sort(() => Math.random() - 0.5);
  const seatingArrangement = [];
  let studentIndex = 0;
  const totalStudents = shuffledStudents.length;

  for (const classroom of classrooms) {
    if (studentIndex >= totalStudents) break;

    const classroomSeating = {
      classroom: classroom._id,
      seats: []
    };

    const seatMatrix = Array(classroom.rows).fill(null).map(() => Array(classroom.columns).fill(null));

    for (let row = 0; row < classroom.rows && studentIndex < totalStudents; row++) {
      for (let col = 0; col < classroom.columns && studentIndex < totalStudents; col++) {
        const currentStudent = shuffledStudents[studentIndex];

        if (isValidPlacement(seatMatrix, row, col, currentStudent.department, classroom.rows, classroom.columns)) {
          seatMatrix[row][col] = currentStudent;
          classroomSeating.seats.push({ row: row + 1, column: col + 1, student: currentStudent._id });
          studentIndex++;
        } else {
          let found = false;
          for (let i = studentIndex + 1; i < totalStudents; i++) {
            const nextStudent = shuffledStudents[i];
            if (isValidPlacement(seatMatrix, row, col, nextStudent.department, classroom.rows, classroom.columns)) {
              seatMatrix[row][col] = nextStudent;
              classroomSeating.seats.push({ row: row + 1, column: col + 1, student: nextStudent._id });
              [shuffledStudents[studentIndex], shuffledStudents[i]] = [shuffledStudents[i], shuffledStudents[studentIndex]];
              studentIndex++;
              found = true;
              break;
            }
          }
          if (!found) {
            seatMatrix[row][col] = currentStudent;
            classroomSeating.seats.push({ row: row + 1, column: col + 1, student: currentStudent._id });
            studentIndex++;
          }
        }
      }
    }

    seatingArrangement.push(classroomSeating);
  }

  return seatingArrangement;
};

const run = async () => {
  try {
    await connectDB();

    const exams = await Exam.find().populate('students').populate('classrooms');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(backupDir, `exams-backup-${timestamp}.json`);

    // Backup current exams
    fs.writeFileSync(backupPath, JSON.stringify(exams, null, 2));
    console.log('Backup written to', backupPath);

    for (const exam of exams) {
      console.log(`Regenerating seating for exam ${exam._id} (${exam.subject || 'no-subject'})`);
      const seatingArrangement = generateSeatingArrangement(exam.students || [], exam.classrooms || []);
      // Update seatingArrangement directly to avoid validation errors on possibly malformed legacy docs
      await Exam.findByIdAndUpdate(exam._id, { seatingArrangement }, { new: true });
      console.log(`Saved seating for exam ${exam._id} — ${seatingArrangement.length} classroom entries`);
    }

    console.log('All exams processed.');
    process.exit(0);
  } catch (err) {
    console.error('Error during regeneration:', err);
    process.exit(1);
  }
};

run();
