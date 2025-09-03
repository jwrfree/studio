
'use client';

import { IncomeStatement } from '@/components/reports/income-statement';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ReportsPage() {
  const router = useRouter();
  
  return (
    <>
      <header className="flex items-center gap-4 p-6 pb-0">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-heading-2">Laporan</h1>
      </header>
      <div className="space-y-6 p-6">
        <IncomeStatement />
        <ExpenseChart />
      </div>
    </>
  );
}
