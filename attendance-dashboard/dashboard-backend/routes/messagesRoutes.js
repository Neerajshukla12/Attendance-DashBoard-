import express from 'express';
import { getContacts, getThread, sendMessage } from '../controllers/messagesController.js';

const router = express.Router();

router.get('/contacts', getContacts);
router.get('/thread/:id', getThread);
router.post('/send', sendMessage);

export default router;
