const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  registerNumber: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  department: { type: String, required: true },
  year: { type: Number, required: true, min: 1, max: 4 },
  subject: { type: String, required: true },
  photo: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);