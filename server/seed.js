const mongoose = require('mongoose');
const User = require('./models/User');
const Company = require('./models/Company');
require('dotenv').config();
const bcrypt = require('bcryptjs');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany({});
  await Company.deleteMany({});

  // Add sample admin
  const hash = await bcrypt.hash('admin123', 10);
  await User.create({ name: 'Admin', email: 'admin@college.com', password: hash, role: 'admin' });

  // Add sample student
  const hash2 = await bcrypt.hash('student123', 10);
  await User.create({ name: 'Student', email: 'student@college.com', password: hash2, role: 'student', cgpa: 8.5 });

  // Add sample companies
  await Company.insertMany([
    { name: 'Google', role: 'Software Engineer', ctc: 25, deadline: new Date('2025-12-01') },
    { name: 'Amazon', role: 'SDE', ctc: 22, deadline: new Date('2025-12-15') }
  ]);

  console.log('Seed data added');
  process.exit();
});
