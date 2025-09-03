import { BudgetSummary } from '@/components/dashboard/budget-summary';

export default function BudgetsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Budgets</h1>
      <BudgetSummary />
    </div>
  );
}
