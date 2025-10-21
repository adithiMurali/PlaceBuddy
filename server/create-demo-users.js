require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// User model
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student','admin'], default: 'student' },
  cgpa: { type: Number, default: 0 },
  branch: { type: String, default: '' },
  resume: { type: String, default: '' }
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);

async function createDemoUsers() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/placement-portal');
    console.log('Connected to MongoDB');

    // Clear existing demo users
    await User.deleteMany({ email: { $in: ['student@example.com', 'admin@example.com'] } });
    console.log('Cleared existing demo users');

    // Create demo student
    const studentPassword = await bcrypt.hash('password123', 10);
    const student = new User({
      name: 'Demo Student',
      email: 'student@example.com',
      password: studentPassword,
      role: 'student',
      cgpa: 8.5,
      branch: 'Computer Science'
    });
    await student.save();
    console.log('Created demo student: student@example.com / password123');

    // Create demo admin
    const adminPassword = await bcrypt.hash('password123', 10);
    const admin = new User({
      name: 'Demo Admin',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin'
    });
    await admin.save();
    console.log('Created demo admin: admin@example.com / password123');

    console.log('\n✅ Demo users created successfully!');
    console.log('\nDemo Credentials:');
    console.log('Student: student@example.com / password123');
    console.log('Admin: admin@example.com / password123');

  } catch (error) {
    console.error('Error creating demo users:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
}

createDemoUsers();
