import express from 'express';
import { getEmployees, getDepartments } from '../controllers/orgController.js';

const router = express.Router();

router.get('/employees', getEmployees);
router.get('/departments', getDepartments);

export default router;
