import { instrument } from '@genkit-ai/googleai';

export async function register() {
  await instrument();
}
