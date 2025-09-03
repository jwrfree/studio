'use client';

import { transactions, categories, Category } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

const CategoryIcon = ({ categoryName }: { categoryName: string }) => {
  const category: Category | undefined = Object.values(categories).find(c => c.name === categoryName);
  
  if (!category) return null;
  
  return (
    <div className={cn("flex h-8 w-8 items-center justify-center rounded-full", category.bgColor)}>
      <category.icon className={cn("h-4 w-4", category.color)} />
    </div>
  )
}

export function RecentTransactions({ limit }: { limit?: number }) {
  const sortedTransactions = transactions
    .sort((a, b) => b.date.getTime() - a.date.getTime());
  
  const transactionsToShow = limit ? sortedTransactions.slice(0, limit) : sortedTransactions;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{limit ? 'Recent Transactions' : 'All Transactions'}</CardTitle>
        <CardDescription>
          {limit ? 'Your last 5 financial activities.' : 'A complete record of your financial activities.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead className="hidden sm:table-cell">Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactionsToShow.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <CategoryIcon categoryName={transaction.category} />
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">{transaction.category}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">{format(transaction.date, 'MMM dd, yyyy')}</TableCell>
                <TableCell className="text-right">
                  <div className={cn(
                      'font-semibold flex items-center justify-end gap-1',
                      transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-foreground'
                  )}>
                      {transaction.type === 'income' ? 
                        <ArrowUpRight className="h-4 w-4" /> : 
                        <ArrowDownLeft className="h-4 w-4" />
                      }
                      <span>${transaction.amount.toFixed(2)}</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
