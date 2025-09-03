
'use client';

import { IncomeStatement } from '@/components/reports/income-statement';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ReportsPage() {
  const router = useRouter();
  
  return (
    <div className="flex h-full flex-col gap-6">
      <header className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <div>
          <h1 className="text-heading-2">Laporan</h1>
          <p className="text-muted-foreground">Analisis mendalam tentang kesehatan keuangan Anda.</p>
        </div>
      </header>
      <div className="flex-1 space-y-6 overflow-y-auto">
        <IncomeStatement />
        <ExpenseChart />
      </div>
    </div>
  );
}
