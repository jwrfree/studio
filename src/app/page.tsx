
import { StatsCards } from '@/components/dashboard/stats-cards';
import { BalanceChart } from '@/components/dashboard/balance-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { BudgetSummary } from '@/components/dashboard/budget-summary';
import { BillReminders } from '@/components/dashboard/bill-reminders';
import { AISummary } from '@/components/dashboard/ai-summary';

export default function DashboardPage() {
  return (
    <div className="flex h-full flex-col">
      <header className="p-6 pb-0">
        <h1 className="text-heading-2">Dashboard</h1>
      </header>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="space-y-6">
          <StatsCards />
          <RecentTransactions limit={6} />
          <AISummary />
          <BalanceChart />
          <BudgetSummary />
          <BillReminders />
        </div>
      </div>
    </div>
  );
}
