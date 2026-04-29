const mongoose = require('mongoose');

const examSchema = new mongoose.Schema({
  examName: { type: String, required: true },
  subject: { type: String, required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
  classrooms: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' }],
  seatingArrangement: [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
    classroom: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' },
    row: Number,
    column: Number,
    seatNumber: String
  }],
  status: { type: String, enum: ['draft', 'scheduled', 'completed'], default: 'draft' }
}, { timestamps: true });

module.exports = mongoose.model('Exam', examSchema);