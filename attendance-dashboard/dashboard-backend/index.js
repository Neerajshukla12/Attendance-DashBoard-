import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import leaveRoutes from './routes/leaveRoutes.js';
import performanceRoutes from './routes/performanceRoutes.js';
import orgRoutes from './routes/orgRoutes.js';
import calendarRoutes from './routes/calendarRoutes.js';
import parkingRoutes from './routes/parkingRoutes.js';
import recruitRoutes from './routes/recruitRoutes.js';
import messagesRoutes from './routes/messagesRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.CLIENT_URL
    ? process.env.CLIENT_URL
    : (origin, cb) => cb(null, true), // allow all origins in dev
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/leave', leaveRoutes);
app.use('/api/performance', performanceRoutes);
app.use('/api/org', orgRoutes);
app.use('/api/calendar', calendarRoutes);
app.use('/api/parking', parkingRoutes);
app.use('/api/recruit', recruitRoutes);
app.use('/api/messages', messagesRoutes);

// Health check
app.get('/', (_req, res) => res.json({ status: 'ok', message: 'LexCorp Dashboard API running' }));

// 404 handler
app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

const server = app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Stop the process using that port or set a different PORT in .env.`);
    process.exit(1);
  }
  throw err;
});
