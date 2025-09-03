
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { transactions, wallets } from '@/lib/data';
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useMemo } from 'react';

const StatCard = ({ title, value, icon: Icon, description, className }: { title: string; value: string; icon: React.ElementType; description: string; className?: string; }) => {
    return (
        <Card className={className}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p className="text-xs text-muted-foreground">{description}</p>
            </CardContent>
        </Card>
    );
};

export function StatsCards() {
    const { totalBalance, income, expenses } = useMemo(() => {
        const totalBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0);
        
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
    }, []);

  return (
    <div className="flex flex-col gap-4">
        <StatCard title="Total Saldo" value={`Rp${totalBalance.toLocaleString('id-ID')}`} icon={Wallet} description="Di semua dompet" />
        <div className="grid grid-cols-2 gap-4">
            <StatCard title="Pemasukan" value={`Rp${income.toLocaleString('id-ID')}`} icon={TrendingUp} description="30 hari terakhir" />
            <StatCard title="Pengeluaran" value={`Rp${expenses.toLocaleString('id-ID')}`} icon={TrendingDown} description="30 hari terakhir" />
        </div>
    </div>
  );
}
