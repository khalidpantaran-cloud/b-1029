// Script to promote an existing user to Admin role
// Usage: node .\scripts\promoteAdmin.js user@example.com

const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/user.model');

const uri = process.env.ATLAS_URI;
if (!uri) {
  console.error('ATLAS_URI not found in .env');
  process.exit(1);
}

const email = process.argv[2];
if (!email) {
  console.error('Usage: node .\\scripts\\promoteAdmin.js user@example.com');
  process.exit(1);
}

(async () => {
  try {
    await mongoose.connect(uri, { dbName: process.env.DB_NAME || undefined });
    console.log('Connected to MongoDB');

    const user = await User.findOne({ email });
    if (!user) {
      console.error('User not found:', email);
      process.exit(1);
    }

    user.role = 'Admin';
    await user.save();
    console.log(`User ${email} promoted to Admin.`);
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
})();
