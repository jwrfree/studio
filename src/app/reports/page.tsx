
'use client';

import { IncomeStatement } from '@/components/reports/income-statement';
import { ExpenseChart } from '@/components/reports/expense-chart';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { subMonths, startOfMonth, endOfMonth } from 'date-fns';
import { CashFlowChart } from '@/components/reports/cash-flow-chart';

type TimeRange = 'last6Months';

export default function ReportsPage() {
  const router = useRouter();
  // For now, date range is fixed to last 6 months for the new charts
  // We can re-introduce dynamic range selection later if needed.
  const [timeRange, setTimeRange] = useState<TimeRange>('last6Months');

  const { dateRange, comparisonRange } = (() => {
    const now = new Date();
    // Defaulting to this month for the income statement for now.
    return {
      dateRange: { from: startOfMonth(now), to: endOfMonth(now) },
      comparisonRange: { from: startOfMonth(subMonths(now, 1)), to: endOfMonth(subMonths(now, 1)) },
    };
  })();
  

  return (
    <>
      <header className="flex items-center justify-between p-4 fade-in">
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
            </Button>
            <h1 className="text-heading-2">Laporan</h1>
        </div>
      </header>
      <div className="space-y-4 p-4">
        <div className="fade-in-up" style={{ animationDelay: '100ms' }}>
          <IncomeStatement dateRange={dateRange} comparisonRange={comparisonRange} />
        </div>
        <div className="fade-in-up" style={{ animationDelay: '200ms' }}>
          <CashFlowChart />
        </div>
        <div className="fade-in-up" style={{ animationDelay: '300ms' }}>
          <ExpenseChart dateRange={dateRange}/>
        </div>
      </div>
    </>
  );
}
