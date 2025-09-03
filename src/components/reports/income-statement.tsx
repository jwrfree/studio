
'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { transactions } from '@/lib/data';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export function IncomeStatement() {
  const { income, expenses, netIncome } = useMemo(() => {
    let income = 0;
    let expenses = 0;

    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

    const monthlyTransactions = transactions.filter(t => new Date(t.date) > oneMonthAgo);
    
    monthlyTransactions.forEach(t => {
      if (t.type === 'income') {
        income += t.amount;
      } else {
        expenses += t.amount;
      }
    });
    
    const netIncome = income - expenses;

    return { income, expenses, netIncome };
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Laporan Laba Rugi</CardTitle>
        <CardDescription>Ringkasan pendapatan dan pengeluaran dalam 30 hari terakhir.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/50 mr-4">
            <TrendingUp className="h-5 w-5 text-green-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">Total Pemasukan</p>
            <p className="text-lg font-semibold">Rp{income.toLocaleString('id-ID')}</p>
          </div>
        </div>

        <div className="flex items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/50 mr-4">
                <TrendingDown className="h-5 w-5 text-red-600" />
            </div>
            <div className="flex-1">
                <p className="text-sm text-muted-foreground">Total Pengeluaran</p>
                <p className="text-lg font-semibold">Rp{expenses.toLocaleString('id-ID')}</p>
            </div>
        </div>
        
        <Separator />

        <div className="flex items-center">
             <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mr-4">
                 <Wallet className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
                <p className="text-sm text-muted-foreground">Pendapatan Bersih</p>
                <p className={cn("text-lg font-bold", netIncome >= 0 ? 'text-primary' : 'text-destructive')}>
                    Rp{netIncome.toLocaleString('id-ID')}
                </p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
