const Student = require('../models/Student');
const Classroom = require('../models/Classroom');
const Exam = require('../models/Exam');

const getDashboardStats = async (req, res) => {
  try {
    const [totalStudents, totalClassrooms, totalExams] = await Promise.all([
      Student.countDocuments(),
      Classroom.countDocuments(),
      Exam.countDocuments()
    ]);

    // Get department-wise student count
    const departmentStats = await Student.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Get year-wise student count
    const yearStats = await Student.aggregate([
      { $group: { _id: '$year', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    // Get recent exams
    const recentExams = await Exam.find()
      .populate('students', 'name')
      .sort({ date: -1 })
      .limit(5);

    res.json({
      totalStudents,
      totalClassrooms,
      totalExams,
      departmentStats,
      yearStats,
      recentExams
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getDashboardStats };