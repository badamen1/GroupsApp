import express from 'express';
import { authMiddleware } from '../../shared/middleware/auth.middleware.js';
import * as messagesController from './messages.controller.js';

const router = express.Router();
router.use(authMiddleware);

router.get('/group/:groupId', messagesController.getGroupMessages);
router.get('/channel/:channelId', messagesController.getChannelMessages);
router.get('/private/:userId', messagesController.getPrivateMessages);

export default router;
