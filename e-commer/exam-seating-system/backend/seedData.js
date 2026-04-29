require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Student = require('./models/Student');
const Classroom = require('./models/Classroom');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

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
    const departments = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL'];
    const subjects = ['Mathematics', 'Physics', 'Chemistry', 'English'];
    const students = [];

    for (let i = 1; i <= 50; i++) {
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
      { roomNumber: '101', floor: 1, rows: 8, columns: 6, totalSeats: 48 },
      { roomNumber: '102', floor: 1, rows: 10, columns: 8, totalSeats: 80 },
      { roomNumber: '201', floor: 2, rows: 12, columns: 6, totalSeats: 72 },
      { roomNumber: '202', floor: 2, rows: 8, columns: 8, totalSeats: 64 }
    ];

    await Classroom.insertMany(classrooms);
    console.log('Sample classrooms created');

    console.log('Seed data created successfully!');
    console.log('Login: admin / password123');
    
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedData();