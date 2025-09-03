import { StatsCards } from '@/components/dashboard/stats-cards';
import { BalanceChart } from '@/components/dashboard/balance-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <StatsCards />
      <BalanceChart />
      <RecentTransactions limit={5} />
    </div>
  );
}
