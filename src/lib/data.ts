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
import type { Transaction, Category, Budget, Wallet, Bill, Asset, Liability, WalletType } from './types';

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


// This function provides a clean copy of the initial demo data.
export function getInitialData() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const previousMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    return {
        transactions: [
            // --- This Month's Data ---
            { id: 'aug1', date: new Date(currentYear, currentMonth, 2, 10, 0), amount: 6500000, category: 'Gaji', type: 'income', description: 'Gaji Bulanan', wallet: 'Rekening Bank Utama' },
            { id: 'aug2', date: new Date(currentYear, currentMonth, 2, 11, 30), amount: 155600, category: 'Makanan & Minuman', type: 'expense', description: 'Belanja Bulanan Supermarket', wallet: 'Kartu Kredit' },
            { id: 'aug3', date: new Date(currentYear, currentMonth, 3, 19, 0), amount: 820000, category: 'Belanja', type: 'expense', description: 'Sepatu Lari Baru', wallet: 'Kartu Kredit' },
            { id: 'aug4', date: new Date(currentYear, currentMonth, 4, 12, 0), amount: 2750000, category: 'Tempat Tinggal', type: 'expense', description: 'Sewa Apartemen Bulan Ini', wallet: 'Rekening Bank Utama' },
            { id: 'aug5', date: new Date(currentYear, currentMonth, 5, 8, 0), amount: 250000, category: 'Transportasi', type: 'expense', description: 'Bensin Mobil', wallet: 'Uang Tunai' },
            { id: 'aug6', date: new Date(currentYear, currentMonth, 7, 14, 0), amount: 2500000, category: 'Freelance', type: 'income', description: 'Proyek Desain Web Klien C', wallet: 'Rekening Bank Utama' },
            { id: 'aug7', date: new Date(currentYear, currentMonth, 10, 9, 0), amount: 480000, category: 'Tagihan', type: 'expense', description: 'Tagihan Listrik & Air', wallet: 'Rekening Bank Utama' },
            { id: 'aug8', date: new Date(currentYear, currentMonth, 12, 20, 0), amount: 250000, category: 'Hiburan', type: 'expense', description: 'Langganan Streaming (Netflix, Spotify)', wallet: 'Kartu Kredit' },
            { id: 'aug9', date: new Date(currentYear, currentMonth, 15, 16, 0), amount: 65000, category: 'Makanan & Minuman', type: 'expense', description: 'Kopi dengan teman', wallet: 'Uang Tunai' },
            { id: 'aug10', date: new Date(currentYear, currentMonth, 18, 10, 0), amount: 1000000, category: 'Investasi', type: 'income', description: 'Dividen Saham TLKM', wallet: 'Akun Investasi' },
            { id: 'aug11', date: new Date(currentYear, currentMonth, 20, 13, 45), amount: 450000, category: 'Belanja', type: 'expense', description: 'Hadiah Ulang Tahun Ibu', wallet: 'Kartu Kredit' },
            { id: 'aug12', date: new Date(currentYear, currentMonth, 22, 18, 0), amount: 350000, category: 'Tagihan', type: 'expense', description: 'Tagihan Internet IndiHome', wallet: 'Rekening Bank Utama' },
            { id: 'aug13', date: new Date(currentYear, currentMonth, 25, 19, 30), amount: 225000, category: 'Makanan & Minuman', type: 'expense', description: 'Makan malam di restoran', wallet: 'Dompet Digital' },

            // --- Last Month's Data ---
            { id: 'jul1', date: new Date(previousMonthYear, previousMonth, 2, 10, 0), amount: 5000000, category: 'Gaji', type: 'income', description: 'Gaji Bulanan', wallet: 'Rekening Bank Utama' },
            { id: 'jul2', date: new Date(previousMonthYear, previousMonth, 3, 11, 30), amount: 124000, category: 'Makanan & Minuman', type: 'expense', description: 'Belanja Bulanan Supermarket', wallet: 'Kartu Kredit' },
            { id: 'jul3', date: new Date(previousMonthYear, previousMonth, 4, 19, 0), amount: 1200000, category: 'Belanja', type: 'expense', description: 'Gadget Baru (Mouse & Keyboard)', wallet: 'Kartu Kredit' },
            { id: 'jul4', date: new Date(previousMonthYear, previousMonth, 5, 12, 0), amount: 2750000, category: 'Tempat Tinggal', type: 'expense', description: 'Sewa Apartemen Bulan Lalu', wallet: 'Rekening Bank Utama' },
            { id: 'jul5', date: new Date(previousMonthYear, previousMonth, 6, 8, 0), amount: 300000, category: 'Transportasi', type: 'expense', description: 'Bensin & Tol', wallet: 'Uang Tunai' },
            { id: 'jul6', date: new Date(previousMonthYear, previousMonth, 10, 14, 0), amount: 1500000, category: 'Freelance', type: 'income', description: 'Proyek Desain Klien B', wallet: 'Rekening Bank Utama' },
            { id: 'jul7', date: new Date(previousMonthYear, previousMonth, 11, 9, 0), amount: 450000, category: 'Tagihan', type: 'expense', description: 'Tagihan Listrik & Air', wallet: 'Rekening Bank Utama' },
            { id: 'jul8', date: new Date(previousMonthYear, previousMonth, 15, 20, 0), amount: 150000, category: 'Hiburan', type: 'expense', description: 'Tiket Nonton Bioskop', wallet: 'Dompet Digital' },
            { id: 'jul9', date: new Date(previousMonthYear, previousMonth, 22, 16, 0), amount: 75000, category: 'Makanan & Minuman', type: 'expense', description: 'Kopi susu', wallet: 'Uang Tunai' },
            { id: 'jul10', date: new Date(previousMonthYear, previousMonth, 25, 10, 0), amount: 750000, category: 'Investasi', type: 'income', description: 'Dividen Saham BBCA', wallet: 'Akun Investasi' },
            { id: 'jul11', date: new Date(previousMonthYear, previousMonth, 28, 13, 45), amount: 950000, category: 'Belanja', type: 'expense', description: 'Jaket Tahan Air', wallet: 'Kartu Kredit' },
        ] as Transaction[],
        budgets: [
            { category: 'Makanan & Minuman', limit: 2000000 },
            { category: 'Belanja', limit: 2500000 },
            { category: 'Transportasi', limit: 750000 },
            { category: 'Hiburan', limit: 500000 },
        ] as Omit<Budget, 'spent'>[],
        wallets: [
            { id: '1', name: 'Rekening Bank Utama', initialBalance: 125000, type: 'bank' },
            { id: '2', name: 'Kartu Kredit', initialBalance: 0, type: 'credit-card' },
            { id: '3', name: 'Dompet Digital', initialBalance: 300000, type: 'bank' },
            { id: '4', name: 'Uang Tunai', initialBalance: 500000, type: 'cash' },
            { id: '5', name: 'Akun Investasi', initialBalance: 25000000, type: 'investment' },
        ] as Wallet[],
        bills: [
            { id: '1', name: 'Langganan Netflix', dueDate: new Date(currentYear, currentMonth + 1, 4), amount: 186000, isPaid: false },
            { id: '2', name: 'Tagihan Telepon', dueDate: new Date(currentYear, currentMonth + 1, 1), amount: 250000, isPaid: false },
            { id: '3', name: 'Asuransi Mobil', dueDate: new Date(currentYear, currentMonth + 1, 9), amount: 750000, isPaid: false },
            { id: '4', name: 'Keanggotaan Gym', dueDate: new Date(currentYear, currentMonth, 29), amount: 300000, isPaid: true },
        ] as Bill[],
        assets: [
            { id: '1', name: 'MacBook Pro 16"', currentValue: 35000000, purchaseDate: new Date('2023-01-15T10:00:00') },
            { id: '2', name: 'Rumah di BSD', currentValue: 2500000000, purchaseDate: new Date('2020-03-20T10:00:00') },
            { id: '3', name: 'Mobil Toyota Camry', currentValue: 450000000, purchaseDate: new Date('2022-08-10T10:00:00') },
        ] as Asset[],
        liabilities: [
            { id: '1', name: 'Cicilan KPR Rumah', totalAmount: 1200000000, paidAmount: 350000000, nextDueDate: new Date(currentYear, currentMonth + 1, 15), icon: Home },
            { id: '2', name: 'Cicilan Mobil', totalAmount: 300000000, paidAmount: 150000000, nextDueDate: new Date(currentYear, currentMonth + 1, 20), icon: Car },
            { id_3: '3', name: 'Pinjaman Pendidikan', totalAmount: 100000000, paidAmount: 75000000, nextDueDate: new Date(currentYear, currentMonth + 1, 25), icon: BookOpen },
            { id: '4', name: 'Utang Kartu Kredit', totalAmount: 15000000, paidAmount: 5000000, nextDueDate: new Date(currentYear, currentMonth + 1, 1), icon: CreditCard },
        ] as Liability[],
    };
}

// This is the mutable, in-memory state of the application.
export let data = getInitialData();

// For easier access in components
export let transactions = data.transactions;
export let budgets = data.budgets;
export let wallets = data.wallets;
export let bills = data.bills;
export let assets = data.assets;
export let liabilities = data.liabilities;
