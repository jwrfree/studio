
'use client';

import { budgets, categories, Category } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { MoreHorizontal } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';

export function BudgetSummary() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Ringkasan Anggaran</CardTitle>
          <CardDescription>Pengeluaran vs target bulanan.</CardDescription>
        </div>
        <Button asChild variant="ghost" size="icon">
          <Link href="/budgets">
            <MoreHorizontal className="h-5 w-5" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {budgets.slice(0, 4).map((budget) => {
            const category = Object.values(categories).find(c => c.name === budget.category);
            const percentage = (budget.spent / budget.limit) * 100;
            const isOverBudget = percentage > 100;

            return (
              <div key={budget.category}>
                <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm">{budget.category}</span>
                    <span className={cn("text-sm font-medium", isOverBudget ? 'text-destructive' : 'text-muted-foreground')}>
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
