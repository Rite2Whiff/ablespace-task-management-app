import * as z from 'zod';

export const fileSchema = z.object({
  filePath: z.string().min(1, 'File path is required'),
  mimetype: z.string().min(1, 'MIME type is required'),
});

export const createTaskSchema = z.object({
  title: z.string().min(10).max(50),
  description: z.string().min(10).max(100).optional(),
  status: z
    .enum(['TODO', 'DOING', 'COMPLETED', 'ONHOLD', 'BACKLOG'])
    .optional(),
  priority: z
    .enum(['NOPRIORITY', 'LOW', 'MEDIUM', 'HIGH', 'URGENT'])
    .optional(),
  resources: z.array(
    z.object({
      name: z.string(),
      link: z.url().optional(),
      fileIndex: z.number().optional(),
    }),
  ),
  files: z.array(fileSchema.optional()).optional(),
  labels: z.array(z.object({ name: z.string() })),
  startDate: z.coerce.date().optional(),
  dueDate: z.coerce.date().optional(),
  parentTaskId: z.uuid().optional(),
  projectId: z.uuid(),
});

export type CreateTaskDto = z.infer<typeof createTaskSchema>;
