import express from 'express';
import { getScore, getGoals, updateGoalProgress, getReviews } from '../controllers/performanceController.js';
const router = express.Router();
router.get('/score', getScore);
router.get('/goals', getGoals);
router.patch('/goals/:id', updateGoalProgress);
router.get('/reviews', getReviews);
export default router;
