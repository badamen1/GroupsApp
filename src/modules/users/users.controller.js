import * as usersService from './users.service.js';

export const getMe = async (req, res, next) => {
  try {
    const user = await usersService.getUserById(req.user.id);
    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const updateMe = async (req, res, next) => {
  try {
    const user = await usersService.updateUser(req.user.id, req.body);
    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await usersService.getUserById(req.params.userId);
    res.json(user);
  } catch (error) {
    next(error);
  }
};
