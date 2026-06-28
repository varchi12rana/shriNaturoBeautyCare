const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/beautysaloon');
    console.log('MongoDB Connected');

    // Check if admin exists
    const adminExists = await User.findOne({ email: 'admin@shribeauty.com' });
    if (adminExists) {
      console.log('Admin already exists.');
      process.exit();
    }

    await User.create({
      name: 'Admin User',
      email: 'admin@shribeauty.com',
      password: 'password123',
      role: 'admin',
      phone: '1234567890'
    });

    console.log('Master Admin Created! Email: admin@shribeauty.com | Password: password123');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();
