'use server';

import { askMetallicaDiscography } from '@/ai/flows/interactive-discography-ai';
import { z } from 'zod';

const schema = z.object({
  query: z.string().min(5, { message: 'Please enter a question with at least 5 characters.' }),
});

type FormState = {
  answer?: string;
  error?: string;
  fieldErrors?: { query?: string[] };
};

export async function getAiAnswer(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = schema.safeParse({
    query: formData.get('query'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid question.',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await askMetallicaDiscography({ query: validatedFields.data.query });
    return { answer: result.answer };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to get an answer from the AI. Please try again.' };
  }
}
