'use server';
/**
 * @fileOverview A flow to parse natural language into a transaction object.
 *
 * - parseTransaction - A function that parses a string to fill transaction details.
 * - TransactionParseInput - The input type for the parseTransaction function.
 * - TransactionParseResult - The return type for the parseTransaction function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { TransactionParseInputSchema, TransactionParseResultSchema } from '@/lib/types';
import type { TransactionParseInput, TransactionParseResult } from '@/lib/types';
import { categories, wallets } from '@/lib/data';

// Get lists of valid category and wallet names to pass to the prompt
const validCategories = Object.values(categories).map(c => c.name).join(', ');
const validWallets = wallets.map(w => w.name).join(', ');

const transactionParserPrompt = ai.definePrompt({
    name: 'transactionParserPrompt',
    input: { schema: TransactionParseInputSchema },
    output: { schema: TransactionParseResultSchema },
    prompt: `You are an expert at parsing transaction descriptions.
    Your task is to extract the amount, a short description, the category, and the wallet from the user's query.

    The current date is ${new Date().toLocaleDateString('id-ID')}.

    Here are the available categories: ${validCategories}.
    Here are the available wallets: ${validWallets}.

    Analyze the user's query: "{{query}}".

    - Determine the transaction amount.
    - Create a concise description from the query.
    - Choose the most appropriate category from the provided list.
    - Identify the wallet used from the provided list.
    - If a category or wallet from the query does not match any in the list, choose the most likely one and return it.
    `,
});

const transactionParserFlow = ai.defineFlow(
  {
    name: 'transactionParserFlow',
    inputSchema: TransactionParseInputSchema,
    outputSchema: TransactionParseResultSchema,
  },
  async (input) => {
    const { output } = await transactionParserPrompt(input);
    if (!output) {
      throw new Error('Failed to parse transaction from input.');
    }
    return output;
  }
);

export async function parseTransaction(input: TransactionParseInput): Promise<TransactionParseResult> {
  return transactionParserFlow(input);
}
