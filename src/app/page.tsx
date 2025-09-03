
import { StatsCards } from '@/components/dashboard/stats-cards';
import { BalanceChart } from '@/components/dashboard/balance-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { BudgetSummary } from '@/components/dashboard/budget-summary';
import { BillReminders } from '@/components/dashboard/bill-reminders';
import { AISummary } from '@/components/dashboard/ai-summary';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Selamat datang kembali! Berikut ringkasan keuangan Anda.</p>
      </header>
      <StatsCards />
      <RecentTransactions limit={6} />
      <div className="grid gap-6 lg:grid-cols-2">
         <Suspense fallback={<Skeleton className="h-40 w-full" />}>
            <AISummary />
        </Suspense>
        <BalanceChart />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <BudgetSummary />
        <BillReminders />
      </div>
    </div>
  );
}
