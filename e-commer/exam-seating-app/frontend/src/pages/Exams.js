import React, { useState, useEffect } from 'react';
import { FiPlus, FiCalendar, FiUsers, FiGrid, FiShuffle, FiDownload, FiPrinter } from 'react-icons/fi';
import { examsAPI, studentsAPI, classroomsAPI } from '../utils/api';
import { exportToPDF, printElement } from '../utils/export';
import Modal from '../components/Modal';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const Exams = () => {
  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [classrooms, setClassrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [seatingModalOpen, setSeatingModalOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);
  const [seatingArrangement, setSeatingArrangement] = useState([]);
  const [formData, setFormData] = useState({
    subject: '',
    date: '',
    duration: '',
    students: [],
    classrooms: []
  });

  const departmentColors = {
    CSE: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    ECE: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    EEE: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    MECH: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    CIVIL: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    IT: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300'
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [examsRes, studentsRes, classroomsRes] = await Promise.all([
        examsAPI.getAll(),
        studentsAPI.getAll(),
        classroomsAPI.getAll()
      ]);
      setExams(examsRes.data);
      setStudents(studentsRes.data);
      setClassrooms(classroomsRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await examsAPI.create(formData);
      toast.success('Exam created successfully');
      setModalOpen(false);
      setFormData({ subject: '', date: '', duration: '', students: [], classrooms: [] });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create exam');
    }
  };

  const generateSeating = async (examId) => {
    try {
      await examsAPI.generateSeating(examId);
      toast.success('Seating arrangement generated successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to generate seating arrangement');
    }
  };

  const viewSeating = async (exam) => {
    try {
      if (!exam.seatingArrangement || exam.seatingArrangement.length === 0) {
        toast.error('Seating arrangement not generated yet. Please generate seating first.');
        return;
      }
      const response = await examsAPI.getSeating(exam._id);
      setSeatingArrangement(response.data);
      setSelectedExam(exam);
      setSeatingModalOpen(true);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch seating arrangement');
    }
  };

  const handleExportPDF = async () => {
    try {
      await exportToPDF('seating-layout', `${selectedExam.subject}-seating.pdf`);
      toast.success('PDF exported successfully');
    } catch (error) {
      toast.error('Failed to export PDF');
    }
  };

  const handlePrint = () => {
    printElement('seating-layout');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Exams Management
        </h1>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <FiPlus className="mr-2" />
          Create Exam
        </button>
      </div>

      {/* Exams List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {exams.map((exam) => (
          <div
            key={exam._id}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                  <FiCalendar className="text-primary-600 dark:text-primary-400" size={20} />
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {exam.subject}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(exam.date).toLocaleDateString()} • {exam.duration} min
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <FiUsers className="mr-2" size={16} />
                {exam.students.length} Students
              </div>
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <FiGrid className="mr-2" size={16} />
                {exam.classrooms.length} Classrooms
              </div>
            </div>

            <div className="flex space-x-2">
              {exam.seatingArrangement && exam.seatingArrangement.length > 0 ? (
                <>
                  <button
                    onClick={() => viewSeating(exam)}
                    className="flex-1 px-3 py-2 text-sm bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-800 transition-colors"
                  >
                    View Seating
                  </button>
                  <button
                    onClick={() => generateSeating(exam._id)}
                    className="px-3 py-2 text-sm bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
                  >
                    <FiShuffle size={16} />
                  </button>
                  <button
                    onClick={async () => {
                      try {
                        await examsAPI.regenerate(exam._id);
                        toast.success('Seating regenerated successfully');
                        fetchData();
                      } catch (err) {
                        toast.error(err.response?.data?.message || 'Failed to regenerate seating');
                      }
                    }}
                    className="px-3 py-2 text-sm bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 rounded-lg hover:bg-yellow-200 dark:hover:bg-yellow-800 transition-colors"
                  >
                    Regenerate
                  </button>
                </>
              ) : (
                <button
                  onClick={() => generateSeating(exam._id)}
                  className="flex-1 px-3 py-2 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center"
                >
                  <FiShuffle className="mr-2" size={16} />
                  Generate Seating
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {exams.length === 0 && (
        <div className="text-center py-12">
          <FiCalendar className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
            No exams scheduled
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Get started by creating a new exam.
          </p>
        </div>
      )}

      {/* Create Exam Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create Exam"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Subject
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Duration (minutes)
              </label>
              <input
                type="number"
                required
                min="30"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Date & Time
            </label>
            <input
              type="datetime-local"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Students
            </label>
            <select
              multiple
              required
              value={formData.students}
              onChange={(e) => setFormData({ 
                ...formData, 
                students: Array.from(e.target.selectedOptions, option => option.value)
              })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white h-32"
            >
              {students.map(student => (
                <option key={student._id} value={student._id}>
                  {student.registerNumber} - {student.name} ({student.department})
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Hold Ctrl/Cmd to select multiple students
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Classrooms
            </label>
            <select
              multiple
              required
              value={formData.classrooms}
              onChange={(e) => setFormData({ 
                ...formData, 
                classrooms: Array.from(e.target.selectedOptions, option => option.value)
              })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white h-24"
            >
              {classrooms.map(classroom => (
                <option key={classroom._id} value={classroom._id}>
                  Room {classroom.roomNumber} - Floor {classroom.floor} ({classroom.totalSeats} seats)
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              Create Exam
            </button>
          </div>
        </form>
      </Modal>

      {/* Seating Arrangement Modal */}
      <Modal
        isOpen={seatingModalOpen}
        onClose={() => setSeatingModalOpen(false)}
        title={`Seating Arrangement - ${selectedExam?.subject}`}
        size="xl"
      >
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {selectedExam && new Date(selectedExam.date).toLocaleDateString()} • {selectedExam?.duration} minutes
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handlePrint}
                className="flex items-center px-3 py-2 text-sm bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                <FiPrinter className="mr-2" size={16} />
                Print
              </button>
              <button
                onClick={handleExportPDF}
                className="flex items-center px-3 py-2 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                <FiDownload className="mr-2" size={16} />
                Export PDF
              </button>
            </div>
          </div>

          <div id="seating-layout" className="space-y-6">
            {seatingArrangement.map((classroomSeating, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Room {classroomSeating.classroom.roomNumber} - Floor {classroomSeating.classroom.floor}
                </h4>
                
                <div 
                  className="grid gap-2 mx-auto"
                  style={{ 
                    gridTemplateColumns: `repeat(${classroomSeating.classroom.columns}, 1fr)`,
                    maxWidth: '800px'
                  }}
                >
                  {Array.from({ length: classroomSeating.classroom.rows * classroomSeating.classroom.columns }).map((_, seatIndex) => {
                    const row = Math.floor(seatIndex / classroomSeating.classroom.columns) + 1;
                    const col = (seatIndex % classroomSeating.classroom.columns) + 1;
                    const seat = classroomSeating.seats.find(s => s.row === row && s.column === col);
                    
                    return (
                      <div
                        key={seatIndex}
                        className={`relative p-2 rounded border text-xs text-center min-h-[60px] flex flex-col justify-center ${
                          seat 
                            ? `${departmentColors[seat.student.department] || 'bg-gray-100 text-gray-800'} cursor-pointer hover:shadow-md transition-shadow`
                            : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                        }`}
                        title={seat ? `${seat.student.name} (${seat.student.registerNumber})` : 'Empty'}
                      >
                        <div className="font-medium">
                          {row}-{col}
                        </div>
                        {seat && (
                          <>
                            <div className="font-semibold truncate">
                              {seat.student.registerNumber}
                            </div>
                            <div className="truncate">
                              {seat.student.name}
                            </div>
                            <div className="text-xs opacity-75">
                              {seat.student.department}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Department Legend:</h5>
            <div className="flex flex-wrap gap-2">
              {Object.entries(departmentColors).map(([dept, colorClass]) => (
                <div key={dept} className={`px-2 py-1 rounded text-xs ${colorClass}`}>
                  {dept}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Exams;