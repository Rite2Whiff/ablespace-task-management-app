import * as z from 'zod';

export const createProjectSchema = z.object({
  title: z.string().min(10).max(30),
  description: z.string().min(10).max(80).optional(),
  priority: z
    .enum(['NOPRIORITY', 'LOW', 'MEDIUM', 'HIGH', 'URGENT'])
    .optional(),
  startDate: z.coerce.date().optional(),
  dueDate: z.coerce.date().optional(),
  leadId: z.string(),
});

export type CreateProjectDto = z.infer<typeof createProjectSchema>;
