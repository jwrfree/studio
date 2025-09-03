
'use client';

import { transactions, categories, Category } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';

const CategoryIcon = ({ categoryName }: { categoryName: string }) => {
  const category: Category | undefined = Object.values(categories).find(c => c.name === categoryName);
  
  if (!category) return null;
  
  return (
    <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", category.bgColor)}>
      <category.icon className={cn("h-5 w-5", category.color)} />
    </div>
  )
}

export function RecentTransactions({ limit }: { limit?: number }) {
  const sortedTransactions = transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const transactionsToShow = limit ? sortedTransactions.slice(0, limit) : sortedTransactions;

  return (
    <Card className="border-0 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Transaksi Terkini</CardTitle>
          <CardDescription>Aktivitas keuangan terakhir Anda.</CardDescription>
        </div>
        {limit && (
            <Button asChild variant="ghost" size="sm">
                <Link href="/transactions">Lihat Semua</Link>
            </Button>
        )}
      </CardHeader>
      <CardContent>
        <Table>
          <TableBody>
            {transactionsToShow.length > 0 ? transactionsToShow.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="p-2">
                  <div className="flex items-center gap-4">
                    <CategoryIcon categoryName={transaction.category} />
                    <div>
                      <p className="font-semibold">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">{format(new Date(transaction.date), 'dd MMM, HH:mm', { locale: id })}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="p-2 text-right">
                  <div className={cn(
                      'font-bold flex items-center justify-end gap-1',
                      transaction.type === 'income' ? 'text-green-600' : 'text-foreground'
                  )}>
                      {transaction.type === 'income' ? 
                        <ArrowUp className="h-4 w-4" /> : 
                        <ArrowDown className="h-4 w-4" />
                      }
                      <span>Rp{transaction.amount.toLocaleString('id-ID')}</span>
                  </div>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={2} className="text-center h-24">
                  Belum ada transaksi.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
