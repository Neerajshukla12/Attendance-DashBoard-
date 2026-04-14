import express from 'express';
import { getSlots, reserveSlot, releaseSlot } from '../controllers/parkingController.js';

const router = express.Router();

router.get('/slots', getSlots);
router.post('/reserve', reserveSlot);
router.post('/release', releaseSlot);

export default router;
