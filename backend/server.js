const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
app.disable('x-powered-by');
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(cors({ origin: frontendUrl.replace(/\/$/, '') }));
app.use(express.json({ limit: '100kb' }));

app.get('/', (req, res) => res.json({ service: 'TaskPilot API', health: '/api/health' }));

app.get('/api/health', async (req, res) => {
  if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    return res.status(503).json({ status: 'unavailable', database: 'configuration-required' });
  }
  try {
    await connectDB();
    return res.json({ status: 'ok', database: 'connected' });
  } catch {
    return res.status(503).json({ status: 'unavailable', database: 'disconnected' });
  }
});

// A Vercel Function may start on any request. Reuse its database connection
// and never terminate the runtime or accept requests before the database is ready.
app.use('/api', async (req, res, next) => {
  if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    return res.status(503).json({ message: 'TaskPilot database configuration is pending. Please contact the administrator.' });
  }
  try {
    await connectDB();
    next();
  } catch {
    res.status(503).json({ message: 'Database temporarily unavailable. Please try again later.' });
  }
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/leaves', require('./routes/leaveRoutes'));
app.use('/api/payroll', require('./routes/payrollRoutes'));
app.use('/api/search', require('./routes/searchRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

async function start() {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET must be configured');
  await connectDB();
  const port = process.env.PORT || 5000;
  app.listen(port, '0.0.0.0', () => console.log(`TaskPilot API listening on port ${port}`));
}

if (require.main === module && !process.env.VERCEL) {
  start().catch(() => {
    console.error('TaskPilot failed to start. Check database connectivity and required environment variables.');
    process.exitCode = 1;
  });
}

// Vercel detects this CommonJS Express export as a Function.
module.exports = app;
