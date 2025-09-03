'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { transactions, categories } from '@/lib/data';
import { TrendingUp, TrendingDown, ArrowRightLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function IncomeStatement() {
  const { income, expenses, netIncome } = useMemo(() => {
    let income = 0;
    let expenses = 0;

    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

    const monthlyTransactions = transactions.filter(t => t.date > oneMonthAgo);
    
    const incomeByType: { [key: string]: number } = {};
    const expensesByCategory: { [key: string]: number } = {};

    monthlyTransactions.forEach(t => {
      if (t.type === 'income') {
        income += t.amount;
        if (!incomeByType[t.category]) {
          incomeByType[t.category] = 0;
        }
        incomeByType[t.category] += t.amount;

      } else {
        expenses += t.amount;
        if (!expensesByCategory[t.category]) {
            expensesByCategory[t.category] = 0;
        }
        expensesByCategory[t.category] += t.amount;
      }
    });
    
    const netIncome = income - expenses;

    return { income, expenses, netIncome, incomeByType, expensesByCategory };
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Laporan Laba Rugi</CardTitle>
        <CardDescription>Ringkasan pendapatan dan pengeluaran Anda selama 30 hari terakhir.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Total Pemasukan</h3>
          </div>
          <div className="flex justify-between items-center text-xl font-bold text-primary">
            <span>Total</span>
            <span>Rp{income.toLocaleString('id-ID')}</span>
          </div>
        </div>

        <Separator />

        <div>
           <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="h-5 w-5 text-destructive" />
            <h3 className="text-lg font-semibold">Total Pengeluaran</h3>
          </div>
          <div className="flex justify-between items-center text-xl font-bold text-destructive">
             <span>Total</span>
            <span>Rp{expenses.toLocaleString('id-ID')}</span>
          </div>
        </div>
        
        <Separator />

        <div>
            <div className="flex items-center gap-2 mb-2">
                 <ArrowRightLeft className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold">Pendapatan Bersih</h3>
            </div>
            <div className="flex justify-between items-center text-2xl font-bold">
                <span>Total</span>
                <span className={netIncome >= 0 ? 'text-primary' : 'text-destructive'}>
                    Rp{netIncome.toLocaleString('id-ID')}
                </span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
