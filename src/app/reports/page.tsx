import { BalanceChart } from '@/components/dashboard/balance-chart';
import { ExpenseChart } from '@/components/dashboard/expense-chart';

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Laporan</h1>
      <BalanceChart />
      <ExpenseChart />
    </div>
  );
}
