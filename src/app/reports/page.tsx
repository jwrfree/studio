'use client';

import { IncomeStatement } from '@/components/reports/income-statement';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { subMonths, startOfMonth, endOfMonth, format } from 'date-fns';

type TimeRange = 'last30' | 'thisMonth' | 'lastMonth';

const timeRangeOptions: { label: string, value: TimeRange }[] = [
  { label: '30 Hari Terakhir', value: 'last30' },
  { label: 'Bulan Ini', value: 'thisMonth' },
  { label: 'Bulan Lalu', value: 'lastMonth' },
];

export default function ReportsPage() {
  const router = useRouter();
  const [timeRange, setTimeRange] = useState<TimeRange>('last30');

  const { dateRange, comparisonRange } = (() => {
    const now = new Date();
    switch (timeRange) {
      case 'thisMonth':
        return {
          dateRange: { from: startOfMonth(now), to: endOfMonth(now) },
          comparisonRange: { from: startOfMonth(subMonths(now, 1)), to: endOfMonth(subMonths(now, 1)) },
        };
      case 'lastMonth':
        const lastMonth = subMonths(now, 1);
        return {
          dateRange: { from: startOfMonth(lastMonth), to: endOfMonth(lastMonth) },
          comparisonRange: { from: startOfMonth(subMonths(now, 2)), to: endOfMonth(subMonths(now, 2)) },
        };
      case 'last30':
      default:
        return {
          dateRange: { from: subMonths(now, 1), to: now },
          comparisonRange: { from: subMonths(now, 2), to: subMonths(now, 1) },
        };
    }
  })();
  
  const selectedLabel = timeRangeOptions.find(opt => opt.value === timeRange)?.label;

  return (
    <>
      <header className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
            </Button>
            <h1 className="text-heading-2">Laporan</h1>
        </div>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    {selectedLabel}
                    <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {timeRangeOptions.map(opt => (
                     <DropdownMenuItem key={opt.value} onClick={() => setTimeRange(opt.value)}>
                        {opt.label}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
      </header>
      <div className="space-y-4 p-4">
        <IncomeStatement dateRange={dateRange} comparisonRange={comparisonRange} />
        <ExpenseChart dateRange={dateRange}/>
      </div>
    </>
  );
}
