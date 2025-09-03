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
  Gift,
  Heart,
  BookOpen,
  CreditCard,
  Landmark,
} from 'lucide-react';
import type { Transaction, Category, Budget, Wallet, Bill, Asset, Liability } from './types';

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
  gifts: { name: 'Hadiah', icon: Gift, color: 'text-rose-500', bgColor: 'bg-rose-100 dark:bg-rose-900/50' },
  health: { name: 'Kesehatan', icon: Heart, color: 'text-red-500', bgColor: 'bg-red-100 dark:bg-red-900/50' },
  education: { name: 'Pendidikan', icon: BookOpen, color: 'text-teal-500', bgColor: 'bg-teal-100 dark:bg-teal-900/50' },
};

export type WalletType = 'bank' | 'credit-card' | 'cash' | 'investment';

// Use static date strings to prevent hydration errors
export let transactions: Transaction[] = [
  { id: '1', date: new Date('2024-07-29T10:00:00'), amount: 5000000, category: 'Gaji', type: 'income', description: 'Gaji Bulanan', wallet: 'Rekening Bank Utama' },
  { id: '2', date: new Date('2024-07-28T11:30:00'), amount: 155600, category: 'Makanan & Minuman', type: 'expense', description: 'Belanja Bulanan Supermarket', wallet: 'Kartu Kredit' },
  { id: '3', date: new Date('2024-07-28T19:00:00'), amount: 820000, category: 'Belanja', type: 'expense', description: 'Sepatu Lari Baru', wallet: 'Kartu Kredit' },
  { id: '4', date: new Date('2024-07-27T12:00:00'), amount: 2750000, category: 'Tempat Tinggal', type: 'expense', description: 'Sewa Apartemen Bulan Ini', wallet: 'Rekening Bank Utama' },
  { id: '5', date: new Date('2024-07-26T08:00:00'), amount: 250000, category: 'Transportasi', type: 'expense', description: 'Bensin Mobil', wallet: 'Rekening Bank Utama' },
  { id: '6', date: new Date('2024-07-25T14:00:00'), amount: 1500000, category: 'Freelance', type: 'income', description: 'Proyek Desain Web Klien A', wallet: 'Rekening Bank Utama' },
  { id: '7', date: new Date('2024-07-24T09:00:00'), amount: 480000, category: 'Tagihan', type: 'expense', description: 'Tagihan Listrik & Air', wallet: 'Rekening Bank Utama' },
  { id: '8', date: new Date('2024-07-23T20:00:00'), amount: 150000, category: 'Hiburan', type: 'expense', description: 'Tiket Nonton Bioskop', wallet: 'Rekening Bank Utama' },
  { id: '9', date: new Date('2024-07-22T16:00:00'), amount: 65000, category: 'Makanan & Minuman', type: 'expense', description: 'Kopi dengan teman', wallet: 'Uang Tunai' },
  { id: '10', date: new Date('2024-07-20T10:00:00'), amount: 750000, category: 'Investasi', type: 'income', description: 'Dividen Saham BBCA', wallet: 'Akun Investasi' },
  { id: '11', date: new Date('2024-07-18T13:45:00'), amount: 950000, category: 'Belanja', type: 'expense', description: 'Jaket Tahan Air', wallet: 'Kartu Kredit' },
  { id: '12', date: new Date('2024-07-15T18:00:00'), amount: 350000, category: 'Tagihan', type: 'expense', description: 'Tagihan Internet IndiHome', wallet: 'Rekening Bank Utama' },
  { id: '13', date: new Date('2024-07-10T19:30:00'), amount: 125000, category: 'Makanan & Minuman', type: 'expense', description: 'Makan malam di warung', wallet: 'Kartu Kredit' },
];

export const budgets: Budget[] = [
  { category: 'Makanan & Minuman', limit: 2000000, spent: 1500000 },
  { category: 'Belanja', limit: 1500000, spent: 1800000 },
  { category: 'Transportasi', limit: 750000, spent: 450000 },
  { category: 'Hiburan', limit: 500000, spent: 300000 },
];

export let wallets: Wallet[] = [
  { id: '1', name: 'Rekening Bank Utama', balance: 10580000, type: 'bank' },
  { id: '2', name: 'Kartu Kredit', balance: -2500000, type: 'credit-card' },
  { id: '3', name: 'Dompet Digital', balance: 3200000, type: 'bank' },
  { id: '4', name: 'Uang Tunai', balance: 500000, type: 'cash' },
  { id: '5', name: 'Akun Investasi', balance: 25000000, type: 'investment' },
];

export const bills: Bill[] = [
    { id: '1', name: 'Langganan Netflix', dueDate: new Date('2024-08-04T10:00:00'), amount: 186000, isPaid: false },
    { id: '2', name: 'Tagihan Telepon', dueDate: new Date('2024-08-01T10:00:00'), amount: 250000, isPaid: false },
    { id: '3', name: 'Asuransi Mobil', dueDate: new Date('2024-08-09T10:00:00'), amount: 750000, isPaid: false },
    { id: '4', name: 'Keanggotaan Gym', dueDate: new Date('2024-07-29T10:00:00'), amount: 300000, isPaid: true },
];

export let assets: Asset[] = [
    { id: '1', name: 'MacBook Pro 16"', currentValue: 35000000, purchaseDate: new Date('2023-01-15T10:00:00') },
    { id: '2', name: 'Rumah di BSD', currentValue: 2500000000, purchaseDate: new Date('2020-03-20T10:00:00') },
    { id: '3', name: 'Mobil Toyota Camry', currentValue: 450000000, purchaseDate: new Date('2022-08-10T10:00:00') },
];

export let liabilities: Liability[] = [
    { id: '1', name: 'Cicilan KPR Rumah', totalAmount: 1200000000, paidAmount: 350000000, nextDueDate: new Date('2024-08-15T10:00:00'), icon: Home },
    { id: '2', name: 'Cicilan Mobil', totalAmount: 300000000, paidAmount: 150000000, nextDueDate: new Date('2024-08-20T10:00:00'), icon: Car },
    { id: '3', name: 'Pinjaman Pendidikan', totalAmount: 100000000, paidAmount: 75000000, nextDueDate: new Date('2024-08-25T10:00:00'), icon: BookOpen },
    { id: '4', name: 'Utang Kartu Kredit', totalAmount: 15000000, paidAmount: 5000000, nextDueDate: new Date('2024-08-01T10:00:00'), icon: CreditCard },
];
