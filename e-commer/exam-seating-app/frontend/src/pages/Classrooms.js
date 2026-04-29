import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit, FiTrash2, FiGrid } from 'react-icons/fi';
import { classroomsAPI } from '../utils/api';
import Modal from '../components/Modal';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const Classrooms = () => {
  const [classrooms, setClassrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClassroom, setEditingClassroom] = useState(null);
  const [formData, setFormData] = useState({
    roomNumber: '',
    floor: '',
    rows: '',
    columns: ''
  });

  useEffect(() => {
    fetchClassrooms();
  }, []);

  const fetchClassrooms = async () => {
    try {
      const response = await classroomsAPI.getAll();
      setClassrooms(response.data);
    } catch (error) {
      toast.error('Failed to fetch classrooms');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        floor: parseInt(formData.floor),
        rows: parseInt(formData.rows),
        columns: parseInt(formData.columns)
      };

      if (editingClassroom) {
        await classroomsAPI.update(editingClassroom._id, data);
        toast.success('Classroom updated successfully');
      } else {
        await classroomsAPI.create(data);
        toast.success('Classroom created successfully');
      }
      setModalOpen(false);
      setEditingClassroom(null);
      setFormData({ roomNumber: '', floor: '', rows: '', columns: '' });
      fetchClassrooms();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (classroom) => {
    setEditingClassroom(classroom);
    setFormData({
      roomNumber: classroom.roomNumber,
      floor: classroom.floor.toString(),
      rows: classroom.rows.toString(),
      columns: classroom.columns.toString()
    });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this classroom?')) {
      try {
        await classroomsAPI.delete(id);
        toast.success('Classroom deleted successfully');
        fetchClassrooms();
      } catch (error) {
        toast.error('Failed to delete classroom');
      }
    }
  };

  const resetModal = () => {
    setModalOpen(false);
    setEditingClassroom(null);
    setFormData({ roomNumber: '', floor: '', rows: '', columns: '' });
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
          Classrooms Management
        </h1>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <FiPlus className="mr-2" />
          Add Classroom
        </button>
      </div>

      {/* Classrooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classrooms.map((classroom) => (
          <div
            key={classroom._id}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                  <FiGrid className="text-primary-600 dark:text-primary-400" size={20} />
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Room {classroom.roomNumber}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Floor {classroom.floor}
                  </p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(classroom)}
                  className="text-primary-600 hover:text-primary-900 dark:text-primary-400 dark:hover:text-primary-300"
                >
                  <FiEdit size={16} />
                </button>
                <button
                  onClick={() => handleDelete(classroom._id)}
                  className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                >
                  <FiTrash2 size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Seats:</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {classroom.totalSeats}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Layout:</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {classroom.rows} × {classroom.columns}
                </span>
              </div>
            </div>

            {/* Visual Layout Preview */}
            <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-xs text-gray-600 dark:text-gray-400 mb-2 text-center">
                Layout Preview
              </div>
              <div 
                className="grid gap-1 mx-auto"
                style={{ 
                  gridTemplateColumns: `repeat(${Math.min(classroom.columns, 8)}, 1fr)`,
                  maxWidth: '200px'
                }}
              >
                {Array.from({ length: Math.min(classroom.rows * classroom.columns, 32) }).map((_, index) => (
                  <div
                    key={index}
                    className="w-4 h-3 bg-primary-200 dark:bg-primary-800 rounded-sm"
                  />
                ))}
                {classroom.rows * classroom.columns > 32 && (
                  <div className="col-span-full text-xs text-center text-gray-500 dark:text-gray-400 mt-1">
                    +{classroom.rows * classroom.columns - 32} more
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {classrooms.length === 0 && (
        <div className="text-center py-12">
          <FiGrid className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
            No classrooms
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Get started by creating a new classroom.
          </p>
          <div className="mt-6">
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
            >
              <FiPlus className="mr-2" />
              Add Classroom
            </button>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={resetModal}
        title={editingClassroom ? 'Edit Classroom' : 'Add Classroom'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Room Number
            </label>
            <input
              type="text"
              required
              value={formData.roomNumber}
              onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="e.g., 101, A-201"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Floor
            </label>
            <input
              type="number"
              required
              min="0"
              value={formData.floor}
              onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Rows
              </label>
              <input
                type="number"
                required
                min="1"
                value={formData.rows}
                onChange={(e) => setFormData({ ...formData, rows: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Columns
              </label>
              <input
                type="number"
                required
                min="1"
                value={formData.columns}
                onChange={(e) => setFormData({ ...formData, columns: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          {formData.rows && formData.columns && (
            <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Seats: <span className="font-medium">{parseInt(formData.rows || 0) * parseInt(formData.columns || 0)}</span>
              </p>
            </div>
          )}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={resetModal}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              {editingClassroom ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Classrooms;