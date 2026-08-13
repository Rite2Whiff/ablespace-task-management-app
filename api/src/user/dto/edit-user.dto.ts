import * as z from 'zod';

export const createUserSchema = z.object({
  fullName: z.string().min(5).max(50).optional(),
  title: z.string().min(5).max(50).optional(),
  username: z.string().min(5).max(50).optional(),
});

export type editUserDto = z.infer<typeof createUserSchema>;
