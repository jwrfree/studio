
import { IncomeStatement } from '@/components/reports/income-statement';
import { ExpenseChart } from '@/components/dashboard/expense-chart';

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Laporan</h1>
        <p className="text-muted-foreground">Analisis mendalam tentang kesehatan keuangan Anda.</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        <IncomeStatement />
        <ExpenseChart />
      </div>
    </div>
  );
}
