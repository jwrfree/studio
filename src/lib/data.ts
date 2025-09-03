import {
  Briefcase,
  Laptop,
  TrendingUp,
  UtensilsCrossed,
  ShoppingBag,
  Home,
  Car,
  Receipt,
  Ticket,
  LayoutDashboard,
  ArrowRightLeft,
  PiggyBank,
  BarChart,
  Wallet as WalletIcon,
  Settings,
} from 'lucide-react';
import type { Transaction, Category, Budget, Wallet, Bill, NavItem } from './types';
import { subDays, addDays } from 'date-fns';

export const categories: { [key: string]: Category } = {
  salary: { name: 'Salary', icon: Briefcase, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/50' },
  freelance: { name: 'Freelance', icon: Laptop, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/50' },
  investments: { name: 'Investments', icon: TrendingUp, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/50' },
  'food-drink': { name: 'Food & Drink', icon: UtensilsCrossed, color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900/50' },
  shopping: { name: 'Shopping', icon: ShoppingBag, color: 'text-pink-600', bgColor: 'bg-pink-100 dark:bg-pink-900/50' },
  housing: { name: 'Housing', icon: Home, color: 'text-indigo-600', bgColor: 'bg-indigo-100 dark:bg-indigo-900/50' },
  transport: { name: 'Transport', icon: Car, color: 'text-yellow-600', bgColor: 'bg-yellow-100 dark:bg-yellow-900/50' },
  bills: { name: 'Bills', icon: Receipt, color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900/50' },
  entertainment: { name: 'Entertainment', icon: Ticket, color: 'text-cyan-600', bgColor: 'bg-cyan-100 dark:bg-cyan-900/50' },
};

export const transactions: Transaction[] = [
  { id: '1', date: subDays(new Date(), 1), amount: 2500, category: 'Salary', type: 'income', description: 'Monthly Salary', wallet: 'Main Bank Account' },
  { id: '2', date: subDays(new Date(), 2), amount: 55.6, category: 'Food & Drink', type: 'expense', description: 'Groceries', wallet: 'Credit Card' },
  { id: '3', date: subDays(new Date(), 2), amount: 120, category: 'Shopping', type: 'expense', description: 'New Shoes', wallet: 'Credit Card' },
  { id: '4', date: subDays(new Date(), 3), amount: 750, category: 'Housing', type: 'expense', description: 'Rent Payment', wallet: 'Main Bank Account' },
  { id: '5', date: subDays(new Date(), 4), amount: 45.5, category: 'Transport', type: 'expense', description: 'Gasoline', wallet: 'Debit Card' },
  { id: '6', date: subDays(new Date(), 5), amount: 300, category: 'Freelance', type: 'income', description: 'Web Design Project', wallet: 'Main Bank Account' },
  { id: '7', date: subDays(new Date(), 6), amount: 80, category: 'Bills', type: 'expense', description: 'Electricity Bill', wallet: 'Main Bank Account' },
  { id: '8', date: subDays(new Date(), 7), amount: 40, category: 'Entertainment', type: 'expense', description: 'Movie Tickets', wallet: 'Debit Card' },
  { id: '9', date: subDays(new Date(), 8), amount: 12.75, category: 'Food & Drink', type: 'expense', description: 'Coffee with friend', wallet: 'Cash' },
  { id: '10', date: subDays(new Date(), 10), amount: 150, category: 'Investments', type: 'income', description: 'Stock Dividend', wallet: 'Investment Account' },
  { id: '11', date: subDays(new Date(), 12), amount: 250, category: 'Shopping', type: 'expense', description: 'New Jacket', wallet: 'Credit Card' },
  { id: '12', date: subDays(new Date(), 15), amount: 65, category: 'Bills', type: 'expense', description: 'Internet Bill', wallet: 'Main Bank Account' },
  { id: '13', date: subDays(new Date(), 20), amount: 35.20, category: 'Food & Drink', type: 'expense', description: 'Dinner out', wallet: 'Credit Card' },
];

export const budgets: Budget[] = [
  { category: 'Food & Drink', limit: 400, spent: 280.5 },
  { category: 'Shopping', limit: 300, spent: 310.0 },
  { category: 'Transport', limit: 150, spent: 90.0 },
  { category: 'Entertainment', limit: 100, spent: 60.0 },
];

export const wallets: Wallet[] = [
  { id: '1', name: 'Main Bank Account', balance: 4580.50 },
  { id: '2', name: 'Credit Card', balance: -750.25 },
  { id: '3', name: 'Debit Card', balance: 1200.00 },
  { id: '4', name: 'Cash', balance: 150.75 },
  { id: '5', name: 'Investment Account', balance: 12500.00 },
];

export const bills: Bill[] = [
    { id: '1', name: 'Netflix Subscription', dueDate: addDays(new Date(), 5), amount: 15.99, isPaid: false },
    { id: '2', name: 'Phone Bill', dueDate: addDays(new Date(), 2), amount: 65.00, isPaid: false },
    { id: '3', name: 'Car Insurance', dueDate: addDays(new Date(), 10), amount: 120.50, isPaid: false },
    { id: '4', name: 'Gym Membership', dueDate: subDays(new Date(), 1), amount: 40.00, isPaid: true },
];


export const navItems: NavItem[] = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/transactions', label: 'Transactions', icon: ArrowRightLeft },
  { href: '/budgets', label: 'Budgets', icon: PiggyBank },
  { href: '/reports', label: 'Reports', icon: BarChart },
  { href: '/wallets', label: 'Wallets', icon: WalletIcon },
  { href: '/settings', label: 'Settings', icon: Settings },
];
