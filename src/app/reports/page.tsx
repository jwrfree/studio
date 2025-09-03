
import { IncomeStatement } from '@/components/reports/income-statement';
import { ExpenseChart } from '@/components/dashboard/expense-chart';

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Laporan</h1>
        <p className="text-muted-foreground">Analisis mendalam tentang kesehatan keuangan Anda.</p>
      </header>
      <IncomeStatement />
      <ExpenseChart />
    </div>
  );
}
