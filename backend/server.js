const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
app.disable('x-powered-by');
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(cors({ origin: frontendUrl.replace(/\/$/, '') }));
app.use(express.json({ limit: '100kb' }));

app.get('/', (req, res) => res.json({ service: 'TaskPilot API' }));
app.get('/api/health', (req, res) => {
  const ready = mongoose.connection.readyState === 1;
  res.status(ready ? 200 : 503).json({ status: ready ? 'ok' : 'unavailable', database: ready ? 'connected' : 'disconnected' });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/leaves', require('./routes/leaveRoutes'));
app.use('/api/payroll', require('./routes/payrollRoutes'));
app.use('/api/search', require('./routes/searchRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));

async function start() {
  if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    throw new Error('MONGO_URI and JWT_SECRET must be configured');
  }
  await connectDB();
  const port = process.env.PORT || 5000;
  app.listen(port, '0.0.0.0', () => console.log(`TaskPilot API listening on port ${port}`));
}

start().catch(() => {
  console.error('TaskPilot failed to start. Check database connectivity and required environment variables.');
  process.exit(1);
});
