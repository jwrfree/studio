'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';
import { transactions } from '@/lib/data';
import { subDays, format } from 'date-fns';
import { useMemo } from 'react';
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const chartConfig = {
  balance: {
    label: 'Balance',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function BalanceChart() {
  const chartData = useMemo(() => {
    const today = new Date();
    const data = [];
    let currentBalance = 5000; // Starting balance assumption

    const sortedTransactions = [...transactions].sort(
      (a, b) => a.date.getTime() - b.date.getTime()
    );

    for (let i = 30; i >= 0; i--) {
      const date = subDays(today, i);
      const dailyTransactions = sortedTransactions.filter(
        (t) => format(t.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
      );

      let dailyNet = 0;
      dailyTransactions.forEach((t) => {
        dailyNet += t.type === 'income' ? t.amount : -t.amount;
      });

      currentBalance += dailyNet;
      
      data.push({
        date: format(date, 'MMM d'),
        balance: currentBalance,
      });
    }
    return data;
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Balance Over Time</CardTitle>
        <CardDescription>Your account balance over the last 30 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <LineChart data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `$${value / 1000}k`}
            />
             <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Line
              dataKey="balance"
              type="monotone"
              stroke="var(--color-balance)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
