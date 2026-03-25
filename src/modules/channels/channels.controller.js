import * as channelsService from './channels.service.js';

export const createChannel = async (req, res, next) => {
  try {
    const channel = await channelsService.createChannel(req.params.groupId, req.body);
    res.status(201).json(channel);
  } catch (error) {
    next(error);
  }
};

export const getChannels = async (req, res, next) => {
  try {
    const channels = await channelsService.getChannels(req.params.groupId);
    res.json(channels);
  } catch (error) {
    next(error);
  }
};

export const deleteChannel = async (req, res, next) => {
  try {
    await channelsService.deleteChannel(req.params.channelId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
