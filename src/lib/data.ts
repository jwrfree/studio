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
  salary: { name: 'Gaji', icon: Briefcase, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/50' },
  freelance: { name: 'Freelance', icon: Laptop, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/50' },
  investments: { name: 'Investasi', icon: TrendingUp, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/50' },
  'food-drink': { name: 'Makanan & Minuman', icon: UtensilsCrossed, color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900/50' },
  shopping: { name: 'Belanja', icon: ShoppingBag, color: 'text-pink-600', bgColor: 'bg-pink-100 dark:bg-pink-900/50' },
  housing: { name: 'Tempat Tinggal', icon: Home, color: 'text-indigo-600', bgColor: 'bg-indigo-100 dark:bg-indigo-900/50' },
  transport: { name: 'Transportasi', icon: Car, color: 'text-yellow-600', bgColor: 'bg-yellow-100 dark:bg-yellow-900/50' },
  bills: { name: 'Tagihan', icon: Receipt, color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900/50' },
  entertainment: { name: 'Hiburan', icon: Ticket, color: 'text-cyan-600', bgColor: 'bg-cyan-100 dark:bg-cyan-900/50' },
};

export const transactions: Transaction[] = [
  { id: '1', date: subDays(new Date(), 1), amount: 5000000, category: 'Gaji', type: 'income', description: 'Gaji Bulanan', wallet: 'Rekening Bank Utama' },
  { id: '2', date: subDays(new Date(), 2), amount: 155600, category: 'Makanan & Minuman', type: 'expense', description: 'Belanja Bulanan', wallet: 'Kartu Kredit' },
  { id: '3', date: subDays(new Date(), 2), amount: 820000, category: 'Belanja', type: 'expense', description: 'Sepatu Baru', wallet: 'Kartu Kredit' },
  { id: '4', date: subDays(new Date(), 3), amount: 2750000, category: 'Tempat Tinggal', type: 'expense', description: 'Sewa Apartemen', wallet: 'Rekening Bank Utama' },
  { id: '5', date: subDays(new Date(), 4), amount: 250000, category: 'Transportasi', type: 'expense', description: 'Bensin', wallet: 'Kartu Debit' },
  { id: '6', date: subDays(new Date(), 5), amount: 1500000, category: 'Freelance', type: 'income', description: 'Proyek Desain Web', wallet: 'Rekening Bank Utama' },
  { id: '7', date: subDays(new Date(), 6), amount: 480000, category: 'Tagihan', type: 'expense', description: 'Tagihan Listrik', wallet: 'Rekening Bank Utama' },
  { id: '8', date: subDays(new Date(), 7), amount: 150000, category: 'Hiburan', type: 'expense', description: 'Tiket Bioskop', wallet: 'Kartu Debit' },
  { id: '9', date: subDays(new Date(), 8), amount: 65000, category: 'Makanan & Minuman', type: 'expense', description: 'Kopi dengan teman', wallet: 'Tunai' },
  { id: '10', date: subDays(new Date(), 10), amount: 750000, category: 'Investasi', type: 'income', description: 'Dividen Saham', wallet: 'Akun Investasi' },
  { id: '11', date: subDays(new Date(), 12), amount: 950000, category: 'Belanja', type: 'expense', description: 'Jaket Baru', wallet: 'Kartu Kredit' },
  { id: '12', date: subDays(new Date(), 15), amount: 350000, category: 'Tagihan', type: 'expense', description: 'Tagihan Internet', wallet: 'Rekening Bank Utama' },
  { id: '13', date: subDays(new Date(), 20), amount: 125000, category: 'Makanan & Minuman', type: 'expense', description: 'Makan malam', wallet: 'Kartu Kredit' },
];

export const budgets: Budget[] = [
  { category: 'Makanan & Minuman', limit: 2000000, spent: 1500000 },
  { category: 'Belanja', limit: 1500000, spent: 1800000 },
  { category: 'Transportasi', limit: 750000, spent: 450000 },
  { category: 'Hiburan', limit: 500000, spent: 300000 },
];

export const wallets: Wallet[] = [
  { id: '1', name: 'Rekening Bank Utama', balance: 10580000 },
  { id: '2', name: 'Kartu Kredit', balance: -2500000 },
  { id: '3', name: 'Kartu Debit', balance: 3200000 },
  { id: '4', name: 'Tunai', balance: 500000 },
  { id: '5', name: 'Akun Investasi', balance: 25000000 },
];

export const bills: Bill[] = [
    { id: '1', name: 'Langganan Netflix', dueDate: addDays(new Date(), 5), amount: 186000, isPaid: false },
    { id: '2', name: 'Tagihan Telepon', dueDate: addDays(new Date(), 2), amount: 250000, isPaid: false },
    { id: '3', name: 'Asuransi Mobil', dueDate: addDays(new Date(), 10), amount: 750000, isPaid: false },
    { id: '4', name: 'Keanggotaan Gym', dueDate: subDays(new Date(), 1), amount: 300000, isPaid: true },
];


export const navItems: NavItem[] = [
  { href: '/', label: 'Dasbor', icon: LayoutDashboard },
  { href: '/transactions', label: 'Transaksi', icon: ArrowRightLeft },
  { href: '/budgets', label: 'Anggaran', icon: PiggyBank },
  { href: '/reports', label: 'Laporan', icon: BarChart },
  { href: '/wallets', label: 'Dompet', icon: WalletIcon },
  { href: '/settings', label: 'Pengaturan', icon: Settings },
];
