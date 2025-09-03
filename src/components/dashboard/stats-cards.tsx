
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { wallets } from '@/lib/data';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useMemo } from 'react';
import { useTransactions } from '@/context/transaction-context';

const StatCard = ({ title, value, icon: Icon, description, className }: { title: string; value: string; icon: React.ElementType; description: string; className?: string; }) => {
    return (
        <Card className={className}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-body-sm font-medium">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-xl font-bold">{value}</div>
                <p className="text-caption text-muted-foreground">{description}</p>
            </CardContent>
        </Card>
    );
};

export function StatsCards() {
    const { transactions } = useTransactions();
    const { totalBalance, income, expenses } = useMemo(() => {
        const calculatedWallets = wallets.map(wallet => {
            const balance = wallet.initialBalance +
              transactions
                .filter(t => t.wallet === wallet.name && t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0) -
              transactions
                .filter(t => t.wallet === wallet.name && t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);
            return { ...wallet, balance };
        });

        const totalBalance = calculatedWallets.reduce((sum, wallet) => sum + wallet.balance, 0);
        
        let income = 0;
        let expenses = 0;

        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

        transactions.filter(t => new Date(t.date) > oneMonthAgo).forEach(t => {
            if (t.type === 'income') {
                income += t.amount;
            } else {
                expenses += t.amount;
            }
        });
        
        return { totalBalance, income, expenses };
    }, [wallets, transactions]);

  return (
    <div className="flex flex-col gap-4">
        <StatCard title="Total Saldo" value={`Rp${totalBalance.toLocaleString('id-ID')}`} icon={Wallet} description="Gabungan semua dompet Anda" />
        <div className="grid grid-cols-2 gap-4">
            <StatCard title="Pemasukan" value={`Rp${income.toLocaleString('id-ID')}`} icon={TrendingUp} description="Dalam 30 hari terakhir" />
            <StatCard title="Pengeluaran" value={`Rp${expenses.toLocaleString('id-ID')}`} icon={TrendingDown} description="Dalam 30 hari terakhir" />
        </div>
    </div>
  );
}
