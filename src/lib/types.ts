
import type { LucideIcon } from 'lucide-react';

export type Transaction = {
  id: string;
  date: Date;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
  wallet: string;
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

export type Wallet = {
  id: string;
  name: string;
  balance: number;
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
};

export type Liability = {
    id: string;
    name: string;
    totalAmount: number;
    paidAmount: number;
    dueDate: Date;
};

export type Asset = {
    id: string;
    name: string;
    currentValue: number;
    purchaseDate: Date;
};
