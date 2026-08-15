import * as z from 'zod';

export const fileSchema = z.object({
  filePath: z.string().min(1, 'File path is required'),
  mimetype: z.string().min(1, 'MIME type is required'),
});

export const lablesSche = z.array(
  z.object({
    name: z.string(),
  }),
);

export const jsonArray = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => {
    if (typeof value === 'string') {
      return JSON.parse(value) as unknown;
    }

    return value;
  }, schema);

export const createTaskSchema = z.object({
  title: z.string().min(10).max(50),
  description: z.string().min(10).max(100).optional(),
  status: z
    .enum(['TODO', 'DOING', 'COMPLETED', 'ONHOLD', 'BACKLOG'])
    .optional(),
  priority: z
    .enum(['NOPRIORITY', 'LOW', 'MEDIUM', 'HIGH', 'URGENT'])
    .optional(),
  resources: jsonArray(
    z.array(
      z.object({
        name: z.string(),
        url: z.url().optional(),
        type: z.enum(['FILE', 'LINK']),
        fileIndex: z.number().optional(),
      }),
    ),
  ),
  files: z.array(fileSchema.optional()).optional(),
  labels: jsonArray(z.array(z.object({ name: z.string() }))),
  startDate: z.coerce.date().optional(),
  dueDate: z.coerce.date().optional(),
  parentTaskId: z.uuid().optional(),
  projectId: z.uuid(),
});

export type CreateTaskDto = z.infer<typeof createTaskSchema>;
