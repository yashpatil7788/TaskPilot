require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');

async function main() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_EMPLOYEE_ID, ADMIN_PASSWORD } = process.env;
  if (![ADMIN_NAME, ADMIN_EMAIL, ADMIN_EMPLOYEE_ID, ADMIN_PASSWORD].every(Boolean) || ADMIN_PASSWORD.length < 12 || ADMIN_PASSWORD.length > 72) {
    throw new Error('Set all ADMIN_* variables and choose a password of 12–72 characters');
  }
  await connectDB();
  if (await User.exists({ $or: [{ role: 'Admin' }, { email: ADMIN_EMAIL.toLowerCase() }, { employeeId: ADMIN_EMPLOYEE_ID }] })) {
    throw new Error('Admin or matching user already exists; no changes made');
  }
  await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL.toLowerCase(), employeeId: ADMIN_EMPLOYEE_ID, password: ADMIN_PASSWORD, role: 'Admin' });
  console.log('Initial administrator created');
}

main().catch(error => {
  console.error('Admin setup failed:', error.message);
  process.exitCode = 1;
}).finally(() => mongoose.disconnect());
