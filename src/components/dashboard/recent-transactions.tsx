'use client';

import { useState } from 'react';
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
import { TransactionFilters } from './transaction-filters';
import type { DateRange } from "react-day-picker"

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
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<DateRange | undefined>(undefined);

  const sortedTransactions = transactions
    .sort((a, b) => b.date.getTime() - a.date.getTime());
  
  const filteredTransactions = sortedTransactions.filter(transaction => {
    const typeMatch = typeFilter === 'all' || transaction.type === typeFilter;
    const categoryMatch = categoryFilter === 'all' || transaction.category === categoryFilter;
    const dateMatch = !dateFilter || (
      (!dateFilter.from || transaction.date >= dateFilter.from) &&
      (!dateFilter.to || transaction.date <= dateFilter.to)
    );
    return typeMatch && categoryMatch && dateMatch;
  });
  
  const transactionsToShow = limit ? filteredTransactions.slice(0, limit) : filteredTransactions;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{limit ? 'Transaksi Terkini' : 'Semua Transaksi'}</CardTitle>
        <CardDescription>
          {limit ? '5 aktivitas keuangan terakhir Anda.' : 'Catatan lengkap aktivitas keuangan Anda.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!limit && (
            <TransactionFilters 
                onTypeChange={setTypeFilter}
                onCategoryChange={setCategoryFilter}
                onDateChange={setDateFilter}
            />
        )}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Deskripsi</TableHead>
              <TableHead className="hidden sm:table-cell">Tanggal</TableHead>
              <TableHead className="text-right">Jumlah</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactionsToShow.length > 0 ? transactionsToShow.map((transaction) => (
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
                      transaction.type === 'income' ? 'text-primary' : 'text-foreground'
                  )}>
                      {transaction.type === 'income' ? 
                        <ArrowUpRight className="h-4 w-4" /> : 
                        <ArrowDownLeft className="h-4 w-4" />
                      }
                      <span>Rp{transaction.amount.toLocaleString('id-ID')}</span>
                  </div>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center h-24">
                  Tidak ada transaksi yang cocok.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
