import express from 'express';
import { authMiddleware } from '../../shared/middleware/auth.middleware.js';
import { validate } from '../../shared/middleware/validate.middleware.js';
import * as groupsController from './groups.controller.js';
import { createGroupSchema, updateGroupSchema } from './groups.validation.js';
import channelsRouter from '../channels/channels.routes.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', validate(createGroupSchema), groupsController.createGroup);
router.get('/', groupsController.getGroups);
router.get('/:groupId', groupsController.getGroupById);
router.put('/:groupId', validate(updateGroupSchema), groupsController.updateGroup);
router.delete('/:groupId', groupsController.deleteGroup);

router.post('/:groupId/members', groupsController.addMember);
router.delete('/:groupId/members/:userId', groupsController.removeMember);

router.use('/:groupId/channels', channelsRouter);

export default router;
