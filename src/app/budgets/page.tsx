import { BudgetSummary } from '@/components/dashboard/budget-summary';
import { BillReminders } from '@/components/dashboard/bill-reminders';

export default function BudgetsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Anggaran & Tagihan</h1>
      <BudgetSummary />
      <BillReminders />
    </div>
  );
}
