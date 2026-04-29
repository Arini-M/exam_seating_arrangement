require('dotenv').config();
const mongoose = require('mongoose');

const checkDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    console.log('MongoDB URI:', process.env.MONGODB_URI);
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected Successfully');
    
    // Check if collections exist
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📋 Available collections:', collections.map(c => c.name));
    
    // Check if admin user exists
    const User = require('./models/User');
    const adminUser = await User.findOne({ username: 'admin' });
    
    if (adminUser) {
      console.log('✅ Admin user exists');
    } else {
      console.log('❌ Admin user not found - run seedData.js');
    }
    
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

checkDB();