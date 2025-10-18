import dotenv from 'dotenv';
import connectDB from '../config/database.js';
import User from '../models/User.js';

dotenv.config();

const seedUsers = async () => {
  try {
    await connectDB();

    // Clear existing users
    await User.deleteMany({});

    // Create demo users
    const users = [
      {
        name: 'John Patient',
        email: 'patient@healthlens.com',
        password: 'patient123',
        role: 'patient',
        age: 35,
        gender: 'male',
        phone: '+1 234 567 8900',
        address: '123 Health Street, Medical City',
      },
      {
        name: 'Dr. Sarah Smith',
        email: 'doctor@healthlens.com',
        password: 'doctor123',
        role: 'doctor',
        age: 42,
        gender: 'female',
        phone: '+1 234 567 8901',
        address: '456 Medical Plaza, Healthcare District',
      },
      {
        name: 'Jane Doe',
        email: 'jane@healthlens.com',
        password: 'patient123',
        role: 'patient',
        age: 28,
        gender: 'female',
        phone: '+1 234 567 8902',
        address: '789 Wellness Ave, Health Town',
      },
    ];

    await User.insertMany(users);

    console.log('✅ Demo users created successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('\nPatient Account:');
    console.log('  Email: patient@healthlens.com');
    console.log('  Password: patient123');
    console.log('\nDoctor Account:');
    console.log('  Email: doctor@healthlens.com');
    console.log('  Password: doctor123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedUsers();
