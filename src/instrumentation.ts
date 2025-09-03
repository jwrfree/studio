import { instrument } from '@genkit-ai/googleai/instrumentation';

export async function register() {
  await instrument();
}
