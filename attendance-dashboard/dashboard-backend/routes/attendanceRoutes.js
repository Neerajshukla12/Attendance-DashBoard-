import express from 'express';
import {
  getStatus, markPresent, checkOut, getStats,
  getMyAttendance, getTeam, getWorkingHistory,
  getMonthlySummary, getCalendar,
} from '../controllers/attendanceController.js';
const router = express.Router();
router.get('/status', getStatus);
router.post('/mark-present', markPresent);
router.post('/check-out', checkOut);
router.get('/stats', getStats);
router.get('/my-attendance', getMyAttendance);
router.get('/team', getTeam);
router.get('/working-history', getWorkingHistory);
router.get('/monthly-summary', getMonthlySummary);
router.get('/calendar', getCalendar);
export default router;
