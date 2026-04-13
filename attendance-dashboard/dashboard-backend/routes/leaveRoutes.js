import express from 'express';
import {
  getWeeklyPattern, getMonthlyStats, getConsumedTypes,
  getMyLeaves, getLeaveRequests, applyLeave
} from '../controllers/leaveController.js';
const router = express.Router();
router.get('/weekly-pattern', getWeeklyPattern);
router.get('/monthly-stats', getMonthlyStats);
router.get('/consumed-types', getConsumedTypes);
router.get('/my-leaves', getMyLeaves);
router.get('/requests', getLeaveRequests);
router.post('/apply', applyLeave);
export default router;
