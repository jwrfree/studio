
'use server';
/**
 * @fileOverview A flow for generating a financial summary from transactions.
 *
 * - financialSummary - A function that analyzes transactions and returns a summary.
 * - FinancialSummaryInput - The input type (array of transactions).
 * - FinancialSummaryOutput - The return type (summary object).
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import {
  Transaction,
  FinancialSummaryOutputSchema,
  FinancialSummaryOutput,
} from '@/lib/types';

// Define the schema for a single transaction within the flow
const TransactionSchema = z.object({
  id: z.string(),
  date: z.string().describe('The date of the transaction in ISO 8601 format.'),
  amount: z.number().describe('The monetary value of the transaction.'),
  category: z.string().describe('The category of the transaction.'),
  type: z.enum(['income', 'expense']).describe('The type of transaction.'),
  description: z.string().describe('A brief description of the transaction.'),
  wallet: z.string().describe('The wallet used for the transaction.'),
});

// The input to the flow is an array of these transactions
const FinancialSummaryInputSchema = z.array(TransactionSchema);
export type FinancialSummaryInput = z.infer<typeof FinancialSummaryInputSchema>;

/**
 * Analyzes a list of financial transactions and returns a smart summary.
 * @param transactions - An array of user transactions.
 * @returns A promise that resolves to the financial summary.
 */
export async function financialSummary(
  input: FinancialSummaryInput
): Promise<FinancialSummaryOutput> {
  return financialSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'financialSummaryPrompt',
  input: { schema: FinancialSummaryInputSchema },
  output: { schema: FinancialSummaryOutputSchema },
  prompt: `You are a friendly and helpful financial assistant for an app called Verde.
Your task is to analyze a user's recent financial transactions and provide a clear, concise, and actionable summary.
The user's currency is Indonesian Rupiah (IDR), but you should not include the currency symbol in your output fields.

Analyze the following list of transactions provided as a JSON object:
{{{json input}}}

Based on your analysis, provide the following in the specified JSON format:
1.  **summary**: Write a one or two-sentence summary of the user's overall financial activity for the period. Mention the general trend (e.g., spending is high, income is good, etc.).
2.  **topCategory**: Identify the single spending category (where type is 'expense') that has the highest total spending. Just state the name of the category.
3.  **suggestion**: Based on the spending patterns, provide one smart, actionable suggestion. For example, if food spending is high, suggest cooking at home. If entertainment is high, suggest looking for free alternatives. Keep it brief and encouraging.
`,
});

const financialSummaryFlow = ai.defineFlow(
  {
    name: 'financialSummaryFlow',
    inputSchema: FinancialSummaryInputSchema,
    outputSchema: FinancialSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
        throw new Error('The AI model did not return a valid summary.');
    }
    return output;
  }
);
