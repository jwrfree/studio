'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { transactions, wallets } from '@/lib/data';
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useMemo } from 'react';

const StatCard = ({ title, value, icon: Icon, change, changeType }: { title: string; value: string; icon: React.ElementType; change?: string, changeType?: 'positive' | 'negative' }) => {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-5 w-5 text-muted-foreground text-primary" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                {change && (
                    <p className={`text-xs ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                        {change} from last month
                    </p>
                )}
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

        // Simple net worth calculation for demonstration
        const netWorth = totalWalletBalance + income - expenses;

        return { netWorth, income, expenses };
    }, []);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Net Worth" value={`$${netWorth.toLocaleString('en-US', {minimumFractionDigits: 2})}`} icon={Wallet} change="+20.1%" changeType="positive" />
        <StatCard title="Monthly Income" value={`$${income.toLocaleString('en-US', {minimumFractionDigits: 2})}`} icon={TrendingUp} change="+15.3%" changeType="positive" />
        <StatCard title="Monthly Expenses" value={`$${expenses.toLocaleString('en-US', {minimumFractionDigits: 2})}`} icon={TrendingDown} change="-5.2%" changeType="negative" />
    </div>
  );
}
