'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { transactions, wallets } from '@/lib/data';
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useMemo } from 'react';

const StatCard = ({ title, value, icon: Icon }: { title: string; value: string; icon: React.ElementType; }) => {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-5 w-5 text-muted-foreground text-primary" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
            </CardContent>
        </Card>
    );
};

export function StatsCards() {
    const { netWorth, income, expenses } = useMemo(() => {
        const totalWalletBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0);
        
        let income = 0;
        let expenses = 0;

        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

        transactions.filter(t => t.date > oneMonthAgo).forEach(t => {
            if (t.type === 'income') {
                income += t.amount;
            } else {
                expenses += t.amount;
            }
        });

        // Simple net worth calculation for demonstration (Assets - Liabilities)
        // In our mock data, credit card has a negative balance, acting as a liability.
        const netWorth = totalWalletBalance;

        return { netWorth, income, expenses };
    }, []);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Kekayaan Bersih" value={`Rp${netWorth.toLocaleString('id-ID')}`} icon={Wallet} />
        <StatCard title="Pemasukan Bulanan" value={`Rp${income.toLocaleString('id-ID')}`} icon={TrendingUp} />
        <StatCard title="Pengeluaran Bulanan" value={`Rp${expenses.toLocaleString('id-ID')}`} icon={TrendingDown} />
    </div>
  );
}
