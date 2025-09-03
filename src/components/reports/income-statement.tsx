
'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Wallet, ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import type { DateRange } from 'react-day-picker';
import { useTransactions } from '@/context/transaction-context';
import type { Transaction } from '@/lib/types';
import { Timestamp } from 'firebase/firestore';

type IncomeStatementProps = {
    dateRange: DateRange;
    comparisonRange: DateRange;
};

const getDate = (date: Date | Timestamp): Date => {
    return date instanceof Timestamp ? date.toDate() : date;
};

const calculateMetrics = (range: DateRange, transactions: Transaction[]) => {
    let income = 0;
    let expenses = 0;
    const { from, to } = range;

    const filteredTransactions = transactions.filter(t => {
        const transactionDate = getDate(t.date);
        return (!from || transactionDate >= from) && (!to || transactionDate <= to);
    });
    
    filteredTransactions.forEach(t => {
      if (t.type === 'income') {
        income += t.amount;
      } else {
        expenses += t.amount;
      }
    });
    
    return { income, expenses, netIncome: income - expenses };
}

const ComparisonIndicator = ({ current, previous, invertedColors = false }: { current: number, previous: number, invertedColors?: boolean }) => {
    if (previous === 0 && current > 0) {
        return (
            <span className="flex items-center text-caption text-success">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                <span>Baru</span>
            </span>
        );
    }
    if (previous === 0 && current === 0) {
        return null;
    }
     if (previous === current) {
         return (
            <span className="flex items-center text-caption text-muted-foreground">
                <Minus className="h-4 w-4 mr-1" />
                <span>Tidak berubah</span>
            </span>
        );
    }
    
    const safePrevious = previous === 0 ? 1 : previous; // Avoid division by zero
    const percentageChange = ((current - safePrevious) / Math.abs(safePrevious)) * 100;
    const isPositive = percentageChange > 0;
    const Icon = isPositive ? ArrowUpRight : ArrowDownRight;
    
    let colorClass = '';
    if (isPositive) {
        colorClass = invertedColors ? 'text-success' : 'text-destructive';
    } else {
        colorClass = invertedColors ? 'text-destructive' : 'text-success';
    }

    return (
        <span className={cn("flex items-center text-caption", colorClass)}>
            <Icon className="h-4 w-4 mr-1" />
            <span>{Math.abs(percentageChange).toFixed(0)}% vs periode sebelumnya</span>
        </span>
    );
};


export function IncomeStatement({ dateRange, comparisonRange }: IncomeStatementProps) {
  const { transactions } = useTransactions();
  const { income, expenses, netIncome } = useMemo(() => calculateMetrics(dateRange, transactions), [dateRange, transactions]);
  const { income: prevIncome, expenses: prevExpenses, netIncome: prevNetIncome } = useMemo(() => calculateMetrics(comparisonRange, transactions), [comparisonRange, transactions]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Laporan Laba Rugi</CardTitle>
        <CardDescription>Ringkasan pendapatan dan pengeluaran Anda.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success-background mr-4 shrink-0">
            <TrendingUp className="h-5 w-5 text-success" />
          </div>
          <div className="flex-1">
            <p className="text-body-sm text-muted-foreground">Total Pemasukan</p>
            <p className="text-heading-2">Rp{income.toLocaleString('id-ID')}</p>
            <ComparisonIndicator current={income} previous={prevIncome} invertedColors />
          </div>
        </div>

        <div className="flex items-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10 mr-4 shrink-0">
                <TrendingDown className="h-5 w-5 text-destructive" />
            </div>
            <div className="flex-1">
                <p className="text-body-sm text-muted-foreground">Total Pengeluaran</p>
                <p className="text-heading-2">Rp{expenses.toLocaleString('id-ID')}</p>
                <ComparisonIndicator current={expenses} previous={prevExpenses} />
            </div>
        </div>
        
        <Separator />

        <div className="flex items-start">
             <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mr-4 shrink-0">
                 <Wallet className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
                <p className="text-body-sm text-muted-foreground">Pendapatan Bersih</p>
                <p className={cn("text-heading-2 font-bold", netIncome >= 0 ? 'text-primary' : 'text-destructive')}>
                    Rp{netIncome.toLocaleString('id-ID')}
                </p>
                 <ComparisonIndicator current={netIncome} previous={prevNetIncome} invertedColors />
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
