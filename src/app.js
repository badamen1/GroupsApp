import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { initSockets } from './sockets/index.js';
import logger from './shared/config/logger.js';
import { errorHandler } from './shared/middleware/error.middleware.js';

// routers
import authRouter from './modules/auth/auth.routes.js';
import userRouter from './modules/users/users.routes.js';
import groupRouter from './modules/groups/groups.routes.js';
import messageRouter from './modules/messages/messages.routes.js';
import fileRouter from './modules/files/files.routes.js';

const app = express();
const httpServer = createServer(app);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static('uploads'));

app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/groups', groupRouter);
app.use('/api/messages', messageRouter);
app.use('/api/files', fileRouter);

app.use(errorHandler);

initSockets(httpServer);

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  logger.info(`Server is running on port ${PORT}`);
});
