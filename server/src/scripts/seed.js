/**
 * Seed Script — Creates the initial admin user
 * Run with: node src/scripts/seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const ADMIN = {
  name: 'Taylor Ann',
  email: 'taylorann.photo.admin@gmail.com',
  password: 'TaylorAnn@2024!',
  role: 'admin',
};

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const existing = await User.findOne({ email: ADMIN.email });
    if (existing) {
      console.log('⚠️  Admin already exists:', existing.email);
      process.exit(0);
    }

    const user = await User.create(ADMIN);
    console.log('✅ Admin user created:', user.email);
    console.log('   Email   :', ADMIN.email);
    console.log('   Password:', ADMIN.password);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
