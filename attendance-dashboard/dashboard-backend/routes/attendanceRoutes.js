import express from 'express';
import {
  getStatus, markPresent, getStats,
  getMyAttendance, getTeam, getWorkingHistory
} from '../controllers/attendanceController.js';
const router = express.Router();
router.get('/status', getStatus);
router.post('/mark-present', markPresent);
router.get('/stats', getStats);
router.get('/my-attendance', getMyAttendance);
router.get('/team', getTeam);
router.get('/working-history', getWorkingHistory);
export default router;
