
'use client';

import * as React from 'react';
import { Pie, PieChart, Cell, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { categories } from '@/lib/data';
import type { DateRange } from 'react-day-picker';
import { useTransactions } from '@/context/transaction-context';
import { Timestamp } from 'firebase/firestore';

const chartConfig = {} as { [key: string]: { label: string; color: string; icon: React.ElementType }};
Object.values(categories).forEach((category, index) => {
    chartConfig[category.name] = {
        label: category.name,
        color: `hsl(var(--chart-${index + 1}))`,
        icon: category.icon,
    }
});

const getDate = (date: Date | Timestamp): Date => {
    return date instanceof Timestamp ? date.toDate() : date;
};


export function ExpenseChart({ dateRange }: { dateRange?: DateRange }) {
    const { transactions } = useTransactions();
    const expenseData = React.useMemo(() => {
        const expenseByCategory: { [key: string]: number } = {};

        const filteredTransactions = transactions.filter(t => {
            if (t.type !== 'expense') return false;
            if (!dateRange) return true; // if no dateRange, include all
            const transactionDate = getDate(t.date);
            return (!dateRange.from || transactionDate >= dateRange.from) && (!dateRange.to || transactionDate <= dateRange.to);
        });

        filteredTransactions.forEach(t => {
            if (!expenseByCategory[t.category]) {
                expenseByCategory[t.category] = 0;
            }
            expenseByCategory[t.category] += t.amount;
        });

        const sortedData = Object.entries(expenseByCategory)
            .map(([category, value]) => ({
                name: category,
                value: value,
                fill: `var(--color-${category})`,
            }))
            .sort((a, b) => b.value - a.value); // Sort by value descending

        return sortedData;

    }, [dateRange, transactions]);

  if (expenseData.length === 0) {
    return (
        <Card className="flex flex-col h-full">
            <CardHeader>
                <CardTitle>Distribusi Pengeluaran</CardTitle>
                <CardDescription>Alokasi dana Anda berdasarkan kategori.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center text-muted-foreground">
                <p>Tidak ada data pengeluaran pada periode ini.</p>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle>Distribusi Pengeluaran</CardTitle>
        <CardDescription>Alokasi dana Anda berdasarkan kategori.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
             <Tooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel formatter={(value, name) => [ `Rp${Number(value).toLocaleString('id-ID')}`, name ]} />}
            />
            <Pie
              data={expenseData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={2}
              activeIndex={0}
            >
               {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={chartConfig[entry.name]?.color} />
                ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" className="text-xs grid grid-cols-2 gap-x-6 gap-y-1" />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
