import express from 'express';
import { getScore, getGoals, getReviews } from '../controllers/performanceController.js';
const router = express.Router();
router.get('/score', getScore);
router.get('/goals', getGoals);
router.get('/reviews', getReviews);
export default router;
