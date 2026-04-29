const mongoose = require('mongoose');

const classroomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  floor: { type: Number, required: true },
  rows: { type: Number, required: true },
  columns: { type: Number, required: true },
  totalSeats: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Classroom', classroomSchema);