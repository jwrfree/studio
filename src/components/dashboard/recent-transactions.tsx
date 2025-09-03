
'use client';

import { categories } from '@/lib/data';
import type { Category, Transaction } from '@/lib/types';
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
import { ArrowDown, ArrowUp, ArrowRightLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { useTransactions } from '@/context/transaction-context';
import { Timestamp } from 'firebase/firestore';

const CategoryIcon = ({ categoryName }: { categoryName: string }) => {
  const category: Category | undefined = Object.values(categories).find(c => c.name === categoryName);
  
  if (!category) {
    return (
      <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", "bg-muted")}>
        <ArrowRightLeft className={cn("h-5 w-5", "text-muted-foreground")} />
      </div>
    );
  }
  
  return (
    <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", category.bgColor)}>
      <category.icon className={cn("h-5 w-5", category.color)} />
    </div>
  )
}

const getDate = (date: Date | Timestamp): Date => {
    return date instanceof Timestamp ? date.toDate() : date;
}

export function RecentTransactions({ limit }: { limit?: number }) {
  const { transactions } = useTransactions();
  
  // Sorting is now handled by the Firestore query, but we can keep it as a fallback.
  const sortedTransactions = transactions
    .sort((a, b) => getDate(b.date).getTime() - getDate(a.date).getTime());
  
  const transactionsToShow = limit ? sortedTransactions.slice(0, limit) : sortedTransactions;

  return (
    <Card className="border-0 shadow-none -mx-4 w-[calc(100%+2rem)]">
      <CardHeader className="flex flex-row items-center justify-between px-4">
        <div>
          <CardTitle>Transaksi Terkini</CardTitle>
          <CardDescription>Aktivitas keuangan terakhir Anda.</CardDescription>
        </div>
        {limit && (
            <Button asChild variant="link" size="sm" className="text-primary">
                <Link href="/transactions">Lihat Semua</Link>
            </Button>
        )}
      </CardHeader>
      <CardContent className="px-0">
        <Table>
          <TableBody>
            {transactionsToShow.length > 0 ? transactionsToShow.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="p-3 px-4">
                  <div className="flex items-center gap-3">
                    <CategoryIcon categoryName={transaction.category} />
                    <div className="flex-1">
                      <p className="text-body-sm font-semibold truncate">{transaction.description}</p>
                      <p className="text-xs text-muted-foreground">{format(getDate(transaction.date), 'dd MMM, HH:mm', { locale: id })}</p>
                    </div>
                     <div className={cn(
                      'text-body-sm font-semibold flex items-center justify-end gap-1',
                      transaction.type === 'income' ? 'text-success' : 'text-foreground'
                  )}>
                      {transaction.type === 'income' ? 
                        <ArrowUp className="h-4 w-4" /> : 
                        <ArrowDown className="h-4 w-4" />
                      }
                      <span>Rp{transaction.amount.toLocaleString('id-ID')}</span>
                  </div>
                  </div>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={2} className="text-center h-24">
                  Belum ada transaksi yang dicatat.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
