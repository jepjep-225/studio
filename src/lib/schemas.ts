import { z } from 'zod';

export const violationSchema = z.object({
  studentId: z.string().min(1, 'Student selection is required.'),
  category: z.string().min(1, 'Violation category is required.'),
  notes: z.string().min(10, 'Please provide detailed notes (min. 10 characters).').max(500, 'Notes cannot exceed 500 characters.'),
});

export type ViolationFormData = z.infer<typeof violationSchema>;
