import prisma from '../../shared/database/prisma.js';

export const getGroupMessages = async (groupId, limit = 50, cursor) => {
  return prisma.message.findMany({
    where: { groupId, type: 'group' },
    take: limit,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
    orderBy: { createdAt: 'desc' }
  });
};

export const getChannelMessages = async (channelId, limit = 50, cursor) => {
  return prisma.message.findMany({
    where: { channelId, type: 'channel' },
    take: limit,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
    orderBy: { createdAt: 'desc' }
  });
};

export const getPrivateMessages = async (userId, otherUserId, limit = 50, cursor) => {
  return prisma.message.findMany({
    where: {
      type: 'private',
      OR: [
        { senderId: userId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: userId }
      ]
    },
    take: limit,
    ...(cursor && { skip: 1, cursor: { id: cursor } }),
    orderBy: { createdAt: 'desc' }
  });
};
