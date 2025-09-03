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
import { useMemo, useState, useEffect } from 'react';
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const chartConfig = {
  balance: {
    label: 'Balance',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function BalanceChart() {
  const [chartColors, setChartColors] = useState({
    lineColor: 'hsl(var(--primary))',
    gridColor: 'rgba(0, 0, 0, 0.1)',
  });

  useEffect(() => {
    // This code now runs only on the client
    const style = getComputedStyle(document.documentElement);
    const primaryColor = style.getPropertyValue('--primary').trim();
    // Foreground comes as HSL values, so we just need the numbers
    const foregroundColor = style.getPropertyValue('--foreground').trim().split(' ').join(',');

    setChartColors({
      lineColor: `hsl(${primaryColor})`,
      gridColor: `rgba(${foregroundColor}, 0.1)`,
    });
  }, []);

  const chartData = useMemo(() => {
    const sortedTransactions = [...transactions].sort(
      (a, b) => a.date.getTime() - b.date.getTime()
    );

    const startingBalance = 5000;
    const datePoints = Array.from({ length: 31 }, (_, i) => subDays(new Date(), 30 - i));
    
    return datePoints.map(date => {
        let balance = startingBalance;
        for (const t of sortedTransactions) {
            if (t.date <= date) {
                balance += t.type === 'income' ? t.amount : -t.amount;
            }
        }
        return {
            date: format(date, 'MMM d'),
            balance: balance,
        };
    });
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
            <CartesianGrid vertical={false} stroke={chartColors.gridColor} />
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
              stroke={chartColors.lineColor}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
