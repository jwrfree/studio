
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { subDays, format } from 'date-fns';
import { useMemo, useState, useEffect } from 'react';
import { Area, AreaChart, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useTransactions } from '@/context/transaction-context';

export function BalanceChart() {
  const { transactions } = useTransactions();
  const [lineColor, setLineColor] = useState('hsl(var(--primary))');

  useEffect(() => {
    // We need to use a MutationObserver to detect changes in the theme
    // and update the line color accordingly.
    const observer = new MutationObserver(() => {
        const style = getComputedStyle(document.documentElement);
        const primaryColor = style.getPropertyValue('--primary').trim();
        setLineColor(`hsl(${primaryColor})`);
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    // Initial color set
    const style = getComputedStyle(document.documentElement);
    const primaryColor = style.getPropertyValue('--primary').trim();
    setLineColor(`hsl(${primaryColor})`);

    return () => observer.disconnect();
  }, []);

  const chartData = useMemo(() => {
    const sortedTransactions = [...transactions].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const startingBalance = 5000000; // Starting balance for the chart
    let currentBalance = startingBalance;
    
    // Aggregate transactions to get daily balances
    const balances: { [key: string]: number } = {};
    sortedTransactions.forEach(t => {
      const date = format(new Date(t.date), 'yyyy-MM-dd');
      if (t.type === 'income') {
        currentBalance += t.amount;
      } else {
        currentBalance -= t.amount;
      }
      balances[date] = currentBalance;
    });

    const data = Array.from({ length: 30 }, (_, i) => {
      const date = subDays(new Date(), 29 - i);
      const dateString = format(date, 'yyyy-MM-dd');
      
      // Find the last known balance on or before this date
      let balance = startingBalance;
      let tempDate = date;
      while (tempDate >= subDays(new Date(), 30)) {
        const tempDateString = format(tempDate, 'yyyy-MM-dd');
        const sortedDates = Object.keys(balances).sort();
        const relevantDates = sortedDates.filter(d => d <= tempDateString);
        if (relevantDates.length > 0) {
            balance = balances[relevantDates[relevantDates.length - 1]];
            break;
        }
        tempDate = subDays(tempDate, 1);
      }

      return {
        date: format(date, 'MMM d'),
        balance,
      };
    });

    return data;
  }, [transactions]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tren Saldo</CardTitle>
        <CardDescription>Visualisasi pergerakan total saldo Anda selama 30 hari terakhir.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[250px] w-full">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
            <XAxis
              dataKey="date"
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
             <Tooltip
              cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: "3 3" }}
              content={<ChartTooltipContent indicator="dot" formatter={(value) => `Rp${Number(value).toLocaleString('id-ID')}`}/>}
            />
            <defs>
                <linearGradient id="fillBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={lineColor} stopOpacity={0.8}/>
                    <stop offset="95%" stopColor={lineColor} stopOpacity={0.1}/>
                </linearGradient>
            </defs>
            <Area
              dataKey="balance"
              type="monotone"
              stroke={lineColor}
              fill="url(#fillBalance)"
              strokeWidth={2}
              dot={false}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
