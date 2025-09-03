
'use client';

import { budgets, categories } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { PiggyBank } from 'lucide-react';

export default function BudgetsPage() {
  return (
    <div className="flex h-full flex-col gap-6">
      <header>
        <h1 className="text-heading-2">Anggaran</h1>
        <p className="text-muted-foreground">Pantau target pengeluaran bulanan Anda.</p>
      </header>
      <div className="flex-1 overflow-y-auto">
        <div className="grid gap-6 md:grid-cols-2">
            {budgets.map((budget) => {
            const category = Object.values(categories).find(c => c.name === budget.category);
            const percentage = (budget.spent / budget.limit) * 100;
            const isOverBudget = percentage > 100;

            return (
                <Card key={budget.category}>
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                    {category ? (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <category.icon className={cn("h-5 w-5", category.color)} />
                        </div>
                    ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <PiggyBank className="h-5 w-5 text-muted-foreground" />
                        </div>
                    )}
                    <div className="flex-1">
                        <CardTitle className="text-base">{budget.category}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="mb-2">
                        <Progress value={Math.min(percentage, 100)} className={cn('h-2', isOverBudget && '[&>div]:bg-destructive')} />
                    </div>
                    <div className="text-sm text-muted-foreground">
                        <span className={cn("font-semibold", isOverBudget ? 'text-destructive' : 'text-foreground')}>
                            Rp{budget.spent.toLocaleString('id-ID')}
                        </span>
                        <span> / Rp{budget.limit.toLocaleString('id-ID')}</span>
                    </div>
                    {isOverBudget && (
                    <p className="text-xs text-destructive mt-1">Anda telah melebihi anggaran!</p>
                    )}
                </CardContent>
                </Card>
            );
            })}
        </div>
      </div>
    </div>
  );
}
