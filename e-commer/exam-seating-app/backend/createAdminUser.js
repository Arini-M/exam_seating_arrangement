require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const createAdminUser = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ username: 'admin' });
    if (existingAdmin) {
      console.log('Admin user already exists');
      mongoose.connection.close();
      return;
    }

    // Create admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin'
    });

    await adminUser.save();
    console.log('✓ Admin user created successfully');
    console.log('Username: admin');
    console.log('Password: password123');
    
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
    mongoose.connection.close();
    process.exit(1);
  }
};

createAdminUser();
