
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
  type: 'income' | 'expense';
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

export const FinancialSummaryOutputSchema = z.object({
  summary: z.string().describe('A one or two sentence summary of the user\'s financial activity.'),
  topCategory: z.string().describe('The spending category with the highest total amount.'),
  suggestion: z.string().describe('A smart, actionable suggestion for the user based on their spending.'),
});
export type FinancialSummaryOutput = z.infer<typeof FinancialSummaryOutputSchema>;
