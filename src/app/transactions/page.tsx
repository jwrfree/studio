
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
import { id } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { TransactionFilters } from '@/components/dashboard/transaction-filters';
import type { DateRange } from "react-day-picker"

const CategoryIcon = ({ categoryName }: { categoryName: string }) => {
  const category: Category | undefined = Object.values(categories).find(c => c.name === categoryName);
  
  if (!category) return null;
  
  return (
    <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", category.bgColor)}>
      <category.icon className={cn("h-5 w-5", category.color)} />
    </div>
  )
}

export default function TransactionsPage() {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<DateRange | undefined>(undefined);

  const sortedTransactions = transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const filteredTransactions = sortedTransactions.filter(transaction => {
    const typeMatch = typeFilter === 'all' || transaction.type === typeFilter;
    const categoryMatch = categoryFilter === 'all' || transaction.category === categoryMatch;
    const dateMatch = !dateFilter || (
      (!dateFilter.from || new Date(transaction.date) >= dateFilter.from) &&
      (!dateFilter.to || new Date(transaction.date) <= dateFilter.to)
    );
    return typeMatch && categoryMatch && dateMatch;
  });

  const resetFilters = () => {
    setTypeFilter('all');
    setCategoryFilter('all');
    setDateFilter(undefined);
  }

  return (
    <div className="flex flex-col gap-6">
        <header>
            <h1 className="text-2xl font-bold tracking-tight">Semua Transaksi</h1>
            <p className="text-muted-foreground">Lihat dan kelola semua catatan keuangan Anda.</p>
        </header>
        <Card>
        <CardContent className="pt-6">
            <TransactionFilters 
                onTypeChange={setTypeFilter}
                onCategoryChange={setCategoryFilter}
                onDateChange={setDateFilter}
                onReset={resetFilters}
            />
            <div className="border rounded-md">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Deskripsi</TableHead>
                    <TableHead className="hidden sm:table-cell">Dompet</TableHead>
                    <TableHead className="text-right">Jumlah</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredTransactions.length > 0 ? filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                        <TableCell className="p-2">
                            <div className="flex items-center gap-4">
                                <CategoryIcon categoryName={transaction.category} />
                                <div>
                                <p className="font-semibold">{transaction.description}</p>
                                <p className="text-sm text-muted-foreground">{format(new Date(transaction.date), 'dd MMM yyyy, HH:mm', { locale: id })}</p>
                                </div>
                            </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell p-2">{transaction.wallet}</TableCell>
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
                        <TableCell colSpan={3} className="text-center h-24">
                        Tidak ada transaksi yang cocok dengan filter.
                        </TableCell>
                    </TableRow>
                    )}
                </TableBody>
                </Table>
            </div>
        </CardContent>
        </Card>
    </div>
  );
}
