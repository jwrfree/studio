
'use client';

import { useMemo } from 'react';
import { budgets as initialBudgets } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import Link from 'next/link';
import { useTransactions } from '@/context/transaction-context';

export function BudgetSummary() {
  const { transactions } = useTransactions();
  const budgetData = useMemo(() => {
    return initialBudgets.map(budget => {
      const spent = transactions
        .filter(t => t.type === 'expense' && t.category === budget.category)
        .reduce((sum, t) => sum + t.amount, 0);
      return { ...budget, spent };
    });
  }, [initialBudgets, transactions]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Anggaran Bulanan</CardTitle>
          <CardDescription>Lacak pengeluaran Anda terhadap target.</CardDescription>
        </div>
        <Button asChild variant="link" size="sm" className="text-primary">
          <Link href="/budgets">
            Lihat Semua
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {budgetData.slice(0, 4).map((budget) => {
            const percentage = (budget.spent / budget.limit) * 100;
            const isOverBudget = percentage > 100;

            return (
              <div key={budget.category}>
                <div className="flex items-center justify-between mb-1">
                    <span className="text-body-sm font-medium">{budget.category}</span>
                    <span className={cn("text-body-sm font-medium", isOverBudget ? 'text-destructive' : 'text-muted-foreground')}>
                        Rp{budget.spent.toLocaleString('id-ID')} / Rp{budget.limit.toLocaleString('id-ID')}
                    </span>
                </div>
                <Progress value={Math.min(percentage, 100)} className={cn("h-2", isOverBudget && '[&>div]:bg-destructive')} />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
