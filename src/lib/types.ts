import type { LucideIcon } from 'lucide-react';
import { z } from 'zod';
import type { Timestamp } from 'firebase/firestore';

export type Transaction = {
  id: string;
  date: Date | Timestamp;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
  wallet: string;
  // This field is only for Firestore and is not part of the main app logic
  createdAt?: Timestamp; 
};

export type Category = {
  name: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
};

export type Budget = {
  category: string;
  limit: number;
  spent: number;
};

export type WalletType = 'bank' | 'credit-card' | 'cash' | 'investment';

export type Wallet = {
  id: string;
  name: string;
  initialBalance: number;
  type: WalletType;
};

export type Bill = {
  id: string;
  name: string;
  dueDate: Date;
  amount: number;
  isPaid: boolean;
};

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  isCentral?: boolean;
};

export type Liability = {
    id: string;
    name: string;
    totalAmount: number;
    paidAmount: number;
    nextDueDate: Date;
    icon: LucideIcon;
};

export type Asset = {
    id: string;
    name: string;
    currentValue: number;
    purchaseDate: Date;
};

export type Goal = {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  icon: LucideIcon;
};


// Define the input schema, which is an array of transactions.
// We use a simplified Zod schema for the transaction object within the flow.
const ZodTransactionSchema = z.object({
  id: z.string(),
  date: z.string(), // Dates will be passed as strings
  amount: z.number(),
  category: z.string(),
  type: z.enum(['income', 'expense']),
  description: z.string(),
  wallet: z.string(),
});

export const FinancialSummaryInputSchema = z.object({
  transactions: z.array(ZodTransactionSchema).describe('A list of recent financial transactions.'),
});
export type FinancialSummaryInput = z.infer<typeof FinancialSummaryInputSchema>;

// Define the output schema for the AI's response.
export const FinancialSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise, friendly, and helpful summary of the user\'s spending habits, written in Indonesian. The summary should be 2-3 sentences long.'),
  topCategory: z.string().describe('The spending category with the highest total expense.'),
  suggestion: z.string().describe('A simple, actionable tip for saving money based on the spending patterns, written in Indonesian.'),
});
export type FinancialSummaryOutput = z.infer<typeof FinancialSummaryOutputSchema>;


// Schema for AI Transaction Parser
export const TransactionParseInputSchema = z.object({
  query: z.string().describe('Natural language input from the user describing a transaction.'),
});
export type TransactionParseInput = z.infer<typeof TransactionParseInputSchema>;

export const TransactionParseResultSchema = z.object({
  amount: z.number().describe('The transaction amount.'),
  description: z.string().describe('A suitable description for the transaction.'),
  category: z.string().describe('The suggested spending category. Must be one of the provided category names.'),
  wallet: z.string().describe('The suggested wallet. Must be one of the provided wallet names.'),
});
export type TransactionParseResult = z.infer<typeof TransactionParseResultSchema>;
