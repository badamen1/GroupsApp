import prisma from '../../shared/database/prisma.js';

export const getUserById = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, username: true, email: true, avatarUrl: true, bio: true, lastSeen: true, createdAt: true }
  });
  if (!user) throw new Error('User not found');
  return user;
};

export const updateUser = async (userId, data) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data,
    select: { id: true, username: true, email: true, avatarUrl: true, bio: true, lastSeen: true, createdAt: true }
  });
  return user;
};
