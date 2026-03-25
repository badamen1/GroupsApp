import prisma from '../../shared/database/prisma.js';

export const createGroup = async (userId, data) => {
  const group = await prisma.group.create({
    data: {
      ...data,
      ownerId: userId,
      members: {
        create: {
          userId,
          role: 'admin'
        }
      }
    }
  });
  return group;
};

export const getGroups = async () => {
  return prisma.group.findMany();
};

export const getGroupById = async (groupId) => {
  return prisma.group.findUnique({
    where: { id: groupId },
    include: { members: true, channels: true }
  });
};

export const updateGroup = async (userId, groupId, data) => {
  const group = await prisma.group.findUnique({ where: { id: groupId } });
  if (!group || group.ownerId !== userId) throw new Error('Unauthorized or group not found');

  return prisma.group.update({
    where: { id: groupId },
    data
  });
};

export const deleteGroup = async (userId, groupId) => {
  const group = await prisma.group.findUnique({ where: { id: groupId } });
  if (!group || group.ownerId !== userId) throw new Error('Unauthorized or group not found');

  return prisma.group.delete({ where: { id: groupId } });
};

export const addMember = async (groupId, memberId, role = 'member') => {
  return prisma.groupMember.create({
    data: { groupId, userId: memberId, role }
  });
};

export const removeMember = async (groupId, memberId) => {
  return prisma.groupMember.delete({
    where: { userId_groupId: { userId: memberId, groupId } }
  });
};
