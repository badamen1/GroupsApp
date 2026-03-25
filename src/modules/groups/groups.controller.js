import * as groupsService from './groups.service.js';

export const createGroup = async (req, res, next) => {
  try {
    const group = await groupsService.createGroup(req.user.id, req.body);
    res.status(201).json(group);
  } catch (error) {
    next(error);
  }
};

export const getGroups = async (req, res, next) => {
  try {
    const groups = await groupsService.getGroups();
    res.json(groups);
  } catch (error) {
    next(error);
  }
};

export const getGroupById = async (req, res, next) => {
  try {
    const group = await groupsService.getGroupById(req.params.groupId);
    if (!group) return res.status(404).json({ error: 'Not found' });
    res.json(group);
  } catch (error) {
    next(error);
  }
};

export const updateGroup = async (req, res, next) => {
  try {
    const group = await groupsService.updateGroup(req.user.id, req.params.groupId, req.body);
    res.json(group);
  } catch (error) {
    next(error);
  }
};

export const deleteGroup = async (req, res, next) => {
  try {
    await groupsService.deleteGroup(req.user.id, req.params.groupId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const addMember = async (req, res, next) => {
  try {
    const member = await groupsService.addMember(req.params.groupId, req.body.userId, req.body.role);
    res.status(201).json(member);
  } catch (error) {
    next(error);
  }
};

export const removeMember = async (req, res, next) => {
  try {
    await groupsService.removeMember(req.params.groupId, req.params.userId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
