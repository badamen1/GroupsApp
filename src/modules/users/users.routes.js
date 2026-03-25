import express from 'express';
import { authMiddleware } from '../../shared/middleware/auth.middleware.js';
import { validate } from '../../shared/middleware/validate.middleware.js';
import * as usersController from './users.controller.js';
import { updateUserSchema } from './users.validation.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/me', usersController.getMe);
router.put('/me', validate(updateUserSchema), usersController.updateMe);
router.get('/:userId', usersController.getUserById);

export default router;
