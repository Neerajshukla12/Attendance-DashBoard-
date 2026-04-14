import express from 'express';
import { getJobs, getPipeline } from '../controllers/recruitController.js';

const router = express.Router();

router.get('/jobs', getJobs);
router.get('/pipeline', getPipeline);

export default router;
