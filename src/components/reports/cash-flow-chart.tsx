
'use client';

import * as React from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';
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
import { subMonths, startOfMonth, format } from 'date-fns';
import { id } from 'date-fns/locale';
import { useTransactions } from '@/context/transaction-context';
import { Timestamp } from 'firebase/firestore';

const chartConfig = {
  income: {
    label: 'Pemasukan',
    color: 'hsl(var(--chart-2))',
  },
  expense: {
    label: 'Pengeluaran',
    color: 'hsl(var(--chart-4))',
  },
};

const getDate = (date: Date | Timestamp): Date => {
    return date instanceof Timestamp ? date.toDate() : date;
};

export function CashFlowChart() {
  const { transactions } = useTransactions();
  const chartData = React.useMemo(() => {
    const data: { month: string; income: number; expense: number }[] = [];
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const targetMonth = subMonths(now, i);
      const monthStart = startOfMonth(targetMonth);
      const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0);
      
      const monthTransactions = transactions.filter(t => {
        const tDate = getDate(t.date);
        return tDate >= monthStart && tDate <= monthEnd;
      });

      const income = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const expense = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      data.push({
        month: format(monthStart, 'MMM', { locale: id }),
        income,
        expense,
      });
    }

    return data;
  }, [transactions]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Arus Kas (6 Bulan Terakhir)</CardTitle>
        <CardDescription>Perbandingan pemasukan dan pengeluaran bulanan.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart data={chartData} accessibilityLayer>
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
              tickFormatter={(value) => `Rp${Number(value) / 1000000}jt`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" formatter={(value) => `Rp${Number(value).toLocaleString('id-ID')}`} />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="income" fill="var(--color-income)" radius={4} />
            <Bar dataKey="expense" fill="var(--color-expense)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
