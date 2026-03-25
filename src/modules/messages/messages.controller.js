import * as messagesService from './messages.service.js';

export const getGroupMessages = async (req, res, next) => {
  try {
    const list = await messagesService.getGroupMessages(req.params.groupId, Number(req.query.limit) || 50, req.query.cursor);
    res.json(list);
  } catch (error) { next(error); }
};

export const getChannelMessages = async (req, res, next) => {
  try {
    const list = await messagesService.getChannelMessages(req.params.channelId, Number(req.query.limit) || 50, req.query.cursor);
    res.json(list);
  } catch (error) { next(error); }
};

export const getPrivateMessages = async (req, res, next) => {
  try {
    const list = await messagesService.getPrivateMessages(req.user.id, req.params.userId, Number(req.query.limit) || 50, req.query.cursor);
    res.json(list);
  } catch (error) { next(error); }
};
