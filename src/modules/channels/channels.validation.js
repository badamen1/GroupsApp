import { z } from 'zod';

export const createChannelSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(50),
    description: z.string().max(255).optional(),
  })
});
