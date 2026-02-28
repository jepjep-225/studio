'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addViolation, mockUser } from '@/lib/data';
import { violationSchema } from './schemas';
import { officerAIAssistedViolationCategorization, OfficerAIAssistedViolationCategorizationInput } from '@/ai/flows/officer-ai-assisted-violation-categorization';

export async function submitViolation(formData: z.infer<typeof violationSchema>) {
  const validatedFields = violationSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the fields.',
    };
  }

  try {
    await addViolation({
      ...validatedFields.data,
      officer: mockUser.name,
    });

    revalidatePath('/');
    revalidatePath('/students');
    revalidatePath(`/students/${validatedFields.data.studentId}`);
    
    return { message: 'Violation reported successfully.' };
  } catch (error) {
    return { message: 'Database Error: Failed to create violation.' };
  }
}

export async function getAISuggestions(input: OfficerAIAssistedViolationCategorizationInput) {
    try {
        const result = await officerAIAssistedViolationCategorization(input);
        return result;
    } catch(error) {
        console.error("AI suggestion failed:", error);
        return {
            error: "Failed to get AI suggestions. Please try again."
        }
    }
}
