import { StatsCards } from '@/components/dashboard/stats-cards';
import { BalanceChart } from '@/components/dashboard/balance-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { BudgetSummary } from '@/components/dashboard/budget-summary';
import { BillReminders } from '@/components/dashboard/bill-reminders';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <StatsCards />
      <BalanceChart />
      <BudgetSummary />
      <BillReminders />
      <RecentTransactions limit={5} />
    </div>
  );
}
