
'use client';

import { IncomeStatement } from '@/components/reports/income-statement';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ReportsPage() {
  const router = useRouter();
  
  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-4 p-6 pb-0">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-heading-2">Laporan</h1>
      </header>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="space-y-6">
          <IncomeStatement />
          <ExpenseChart />
        </div>
      </div>
    </div>
  );
}
