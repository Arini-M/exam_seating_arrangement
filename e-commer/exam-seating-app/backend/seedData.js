require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Student = require('./models/Student');
const Classroom = require('./models/Classroom');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Student.deleteMany({});
    await Classroom.deleteMany({});

    // Create admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin'
    });
    await adminUser.save();
    console.log('Admin user created');

    // Create sample students
    const departments = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT'];
    const subjects = ['Mathematics', 'Physics', 'Chemistry', 'English', 'Computer Science'];
    const students = [];

    for (let i = 1; i <= 100; i++) {
      const dept = departments[Math.floor(Math.random() * departments.length)];
      const year = Math.floor(Math.random() * 4) + 1;
      const subject = subjects[Math.floor(Math.random() * subjects.length)];
      
      students.push({
        registerNumber: `${dept}${year}${String(i).padStart(3, '0')}`,
        name: `Student ${i}`,
        department: dept,
        year: year,
        subject: subject
      });
    }

    await Student.insertMany(students);
    console.log('Sample students created');

    // Create sample classrooms
    const classrooms = [
      { roomNumber: '101', floor: 1, rows: 8, columns: 6 },
      { roomNumber: '102', floor: 1, rows: 10, columns: 8 },
      { roomNumber: '201', floor: 2, rows: 12, columns: 6 },
      { roomNumber: '202', floor: 2, rows: 8, columns: 8 },
      { roomNumber: '301', floor: 3, rows: 10, columns: 10 },
      { roomNumber: 'A-101', floor: 1, rows: 6, columns: 8 },
      { roomNumber: 'A-201', floor: 2, rows: 8, columns: 10 },
      { roomNumber: 'B-101', floor: 1, rows: 12, columns: 8 }
    ];

    const classroomDocs = classrooms.map(room => ({
      ...room,
      totalSeats: room.rows * room.columns
    }));

    await Classroom.insertMany(classroomDocs);
    console.log('Sample classrooms created');

    console.log('Sample data seeded successfully!');
    console.log('Login credentials:');
    console.log('Username: admin');
    console.log('Password: password123');
    
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => {
  seedData();
});