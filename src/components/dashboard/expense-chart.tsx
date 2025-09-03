'use client';

import * as React from 'react';
import { Pie, PieChart, Cell } from 'recharts';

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
  ChartConfig,
} from '@/components/ui/chart';
import { transactions, categories } from '@/lib/data';

const chartConfig = {} as ChartConfig;
Object.values(categories).forEach((category, index) => {
    chartConfig[category.name] = {
        label: category.name,
        color: `hsl(var(--chart-${index + 1}))`,
        icon: category.icon,
    }
});


export function ExpenseChart() {
    const expenseData = React.useMemo(() => {
        const expenseByCategory: { [key: string]: number } = {};
        transactions.filter(t => t.type === 'expense').forEach(t => {
            if (!expenseByCategory[t.category]) {
                expenseByCategory[t.category] = 0;
            }
            expenseByCategory[t.category] += t.amount;
        });

        return Object.entries(expenseByCategory).map(([category, value]) => ({
            name: category,
            value: value,
            fill: `var(--color-${category})`,
        }));
    }, []);

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle>Expense Breakdown</CardTitle>
        <CardDescription>Your spending by category this month</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
             <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={expenseData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={5}
            >
               {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
