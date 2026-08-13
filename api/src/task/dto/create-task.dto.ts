import * as z from 'zod';

export const createTaskSchema = z.object({
  title: z.string().min(10).max(50),
  description: z.string().min(10).max(100).optional().optional(),
  resources: z.array(z.object({ name: z.string(), link: z.url() })).optional(),
  label: z.array(z.string()).optional(),
});
