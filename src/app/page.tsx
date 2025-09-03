
import { StatsCards } from '@/components/dashboard/stats-cards';
import { BalanceChart } from '@/components/dashboard/balance-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { BudgetSummary } from '@/components/dashboard/budget-summary';
import { BillReminders } from '@/components/dashboard/bill-reminders';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Selamat datang kembali! Berikut ringkasan keuangan Anda.</p>
      </header>
      <StatsCards />
      <div className="grid gap-6 lg:grid-cols-2">
        <BalanceChart />
        <RecentTransactions limit={5} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <BudgetSummary />
        <BillReminders />
      </div>
    </div>
  );
}
