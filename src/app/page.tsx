import { StatsCards } from '@/components/dashboard/stats-cards';
import { BalanceChart } from '@/components/dashboard/balance-chart';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { BudgetSummary } from '@/components/dashboard/budget-summary';
import { BillReminders } from '@/components/dashboard/bill-reminders';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <StatsCards />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <BalanceChart />
        </div>
        <div className="lg:col-span-1">
          <ExpenseChart />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2 md:col-span-2">
          <RecentTransactions />
        </div>
        <div className="xl:col-span-1">
          <BudgetSummary />
        </div>
      </div>
       <div className="grid grid-cols-1 gap-6">
          <BillReminders />
        </div>
    </div>
  );
}
