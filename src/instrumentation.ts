
import { instrument } from 'genkit/instrumentation';

export async function register() {
  await instrument();
}
