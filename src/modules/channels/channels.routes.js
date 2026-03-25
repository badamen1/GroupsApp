import express from 'express';
import { validate } from '../../shared/middleware/validate.middleware.js';
import * as channelsController from './channels.controller.js';
import { createChannelSchema } from './channels.validation.js';

const router = express.Router({ mergeParams: true });

router.post('/', validate(createChannelSchema), channelsController.createChannel);
router.get('/', channelsController.getChannels);
router.delete('/:channelId', channelsController.deleteChannel);

export default router;
