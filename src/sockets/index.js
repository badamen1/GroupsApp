import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import prisma from '../shared/database/prisma.js';
import logger from '../shared/config/logger.js';

let io;

export const initSockets = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST']
    }
  });

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) {
         return next(new Error('Unauthorized'));
      }
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await prisma.user.findUnique({ where: { id: decoded.userId }});
      if (!user) {
        return next(new Error('Unauthorized'));
      }
      socket.user = user;

      // Update presence
      await prisma.user.update({
        where: { id: user.id },
        data: { lastSeen: new Date() }
      });

      next();
    } catch (err) {
      next(new Error('Unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    logger.info(`User connected via socket: ${socket.user.username}`);
    
    io.emit('presence_update', { userId: socket.user.id, status: 'online', lastSeen: socket.user.lastSeen });

    socket.on('join_room', (roomId) => {
      socket.join(roomId);
      logger.info(`User ${socket.user.id} joined room ${roomId}`);
    });

    socket.on('send_message', async (data) => {
      try {
        const { roomId, content, messageType, fileUrl } = data;
        const type = data.type || 'group'; 

        const message = await prisma.message.create({
          data: {
            senderId: socket.user.id,
            type,
            groupId: type === 'group' ? roomId : undefined,
            channelId: type === 'channel' ? roomId : undefined,
            receiverId: type === 'private' ? roomId : undefined,
            content,
            messageType: messageType || 'text',
            fileUrl
          },
          include: { sender: { select: { id: true, username: true, avatarUrl: true } } }
        });

        io.to(roomId).emit('new_message', { message });
        socket.emit('message_delivered', { messageId: message.id });
      } catch (err) {
        logger.error(`Error sending message: ${err.message}`);
      }
    });

    socket.on('typing', ({ roomId }) => {
      socket.to(roomId).emit('user_typing', { userId: socket.user.id, roomId });
    });

    socket.on('mark_as_read', async ({ messageId }) => {
      try {
        await prisma.messageStatus.upsert({
          where: { messageId_userId: { messageId, userId: socket.user.id } },
          update: { status: 'read' },
          create: { messageId, userId: socket.user.id, status: 'read' }
        });
        
        const msg = await prisma.message.findUnique({ where: { id: messageId } });
        if (msg) {
          io.to(msg.senderId).emit('message_read', { messageId, userId: socket.user.id });
        }
      } catch (err) {
        logger.error(`Error marking message as read: ${err.message}`);
      }
    });

    socket.on('set_presence', async ({ status }) => {
      io.emit('presence_update', { userId: socket.user.id, status, lastSeen: new Date() });
      if (status === 'offline') {
        await prisma.user.update({
          where: { id: socket.user.id },
          data: { lastSeen: new Date() }
        });
      }
    });

    socket.on('disconnect', async () => {
      logger.info(`User disconnected: ${socket.user.username}`);
      await prisma.user.update({
        where: { id: socket.user.id },
        data: { lastSeen: new Date() }
      });
      io.emit('presence_update', { userId: socket.user.id, status: 'offline', lastSeen: new Date() });
    });
  });
};

export const getIo = () => io;
