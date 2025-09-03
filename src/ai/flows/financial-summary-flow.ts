
'use server';

/**
 * @fileOverview A financial assistant AI flow that analyzes transactions.
 * 
 * - financialSummary - A function that generates a summary of financial transactions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { Transaction } from '@/lib/types';
import { FinancialSummaryInputSchema, FinancialSummaryOutputSchema } from '@/lib/types';
import type { FinancialSummaryOutput } from '@/lib/types';


const financialSummaryPrompt = ai.definePrompt({
    name: 'financialSummaryPrompt',
    input: { schema: FinancialSummaryInputSchema },
    output: { schema: FinancialSummaryOutputSchema },
    prompt: `You are a friendly and insightful financial assistant. Your goal is to provide a helpful summary of the user's recent transactions in Indonesian.

    Analyze the following transactions:
    {{#each transactions}}
    - {{date}}: {{description}} - {{amount}} ({{category}}, {{type}})
    {{/each}}
    
    Based on this data, provide a concise summary of spending habits. Identify the category with the highest total expenses. Finally, offer one simple, actionable savings tip.
    Keep the tone encouraging and easy to understand.
    `,
});

const financialSummaryFlow = ai.defineFlow(
  {
    name: 'financialSummaryFlow',
    inputSchema: FinancialSummaryInputSchema,
    outputSchema: FinancialSummaryOutputSchema,
  },
  async (input) => {
    // Filter out income transactions, as we only want to analyze expenses
    const expenseTransactions = input.transactions.filter(t => t.type === 'expense');

    if (expenseTransactions.length === 0) {
        return {
            summary: "Belum ada data pengeluaran untuk dianalisis.",
            topCategory: "Tidak ada",
            suggestion: "Mulai catat pengeluaranmu untuk mendapatkan ringkasan dari AI.",
        };
    }
    
    const { output } = await financialSummaryPrompt({ transactions: expenseTransactions });
    
    if (!output) {
      throw new Error('Failed to generate financial summary.');
    }

    return output;
  }
);


export async function financialSummary(transactions: Transaction[]): Promise<FinancialSummaryOutput> {
  // Convert Date objects to ISO strings for Zod validation
  const formattedTransactions = transactions.map(t => ({
    ...t,
    date: new Date(t.date).toISOString(),
  }));
  return financialSummaryFlow({ transactions: formattedTransactions });
}
