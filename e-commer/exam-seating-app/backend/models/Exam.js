const mongoose = require('mongoose');

const examSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  date: { type: Date, required: true },
  duration: { type: Number, required: true }, // in minutes
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
  classrooms: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' }],
  seatingArrangement: [{
    classroom: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' },
    seats: [{
      row: Number,
      column: Number,
      student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' }
    }]
  }]
}, { timestamps: true });

module.exports = mongoose.model('Exam', examSchema);