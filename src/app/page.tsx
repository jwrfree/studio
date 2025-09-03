import { StatsCards } from '@/components/dashboard/stats-cards';
import { BalanceChart } from '@/components/dashboard/balance-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { BudgetSummary } from '@/components/dashboard/budget-summary';
import { BillReminders } from '@/components/dashboard/bill-reminders';
import { AISummary } from '@/components/dashboard/ai-summary';
import { NetWorthCard } from '@/components/dashboard/net-worth-card';

export default function DashboardPage() {
  return (
    <>
      <header className="p-4">
        <h1 className="text-heading-2">Dashboard</h1>
      </header>
      <div className="space-y-4 p-4">
        <StatsCards />
        <NetWorthCard />
        <RecentTransactions limit={6} />
        <AISummary />
        <BalanceChart />
        <BudgetSummary />
        <BillReminders />
      </div>
    </>
  );
}
