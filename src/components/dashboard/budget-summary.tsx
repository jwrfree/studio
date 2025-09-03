'use client';

import { budgets, categories, Category } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { PiggyBank } from 'lucide-react';

export function BudgetSummary() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ringkasan Anggaran</CardTitle>
        <CardDescription>Pengeluaran Anda terhadap target bulanan.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {budgets.map((budget) => {
            const category = Object.values(categories).find(c => c.name === budget.category);
            const percentage = (budget.spent / budget.limit) * 100;
            const isOverBudget = percentage > 100;

            return (
              <div key={budget.category}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {category ? (
                      <div className={cn("flex h-8 w-8 items-center justify-center rounded-full", category.bgColor)}>
                        <category.icon className={cn("h-4 w-4", category.color)} />
                      </div>
                    ) : (
                       <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                        <PiggyBank className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                    <span className="font-medium">{budget.category}</span>
                  </div>
                  <span className={cn("text-sm font-semibold", isOverBudget ? 'text-destructive' : 'text-muted-foreground')}>
                    Rp{budget.spent.toLocaleString('id-ID')} / Rp{budget.limit.toLocaleString('id-ID')}
                  </span>
                </div>
                <Progress value={Math.min(percentage, 100)} className={cn(isOverBudget && '[&>div]:bg-destructive')} />
                {isOverBudget && (
                  <p className="text-xs text-destructive mt-1">Anda telah melebihi anggaran!</p>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
