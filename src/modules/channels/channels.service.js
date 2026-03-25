import prisma from '../../shared/database/prisma.js';

export const createChannel = async (groupId, data) => {
  return prisma.channel.create({
    data: {
      ...data,
      groupId
    }
  });
};

export const getChannels = async (groupId) => {
  return prisma.channel.findMany({
    where: { groupId }
  });
};

export const deleteChannel = async (channelId) => {
  return prisma.channel.delete({
    where: { id: channelId }
  });
};
