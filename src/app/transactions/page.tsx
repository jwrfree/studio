
'use client';

import { useState, useMemo } from 'react';
import { transactions as initialTransactions, categories } from '@/lib/data';
import type { Category, Transaction } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { AddTransactionForm } from '@/components/add-transaction-dialog';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp, Trash2, Plus } from 'lucide-react';
import { TransactionFilters } from '@/components/dashboard/transaction-filters';
import type { DateRange } from "react-day-picker"
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const CategoryIcon = ({ categoryName }: { categoryName: string }) => {
  const category: Category | undefined = Object.values(categories).find(c => c.name === categoryName);
  
  if (!category) return null;
  
  return (
    <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", category.bgColor)}>
      <category.icon className={cn("h-5 w-5", category.color)} />
    </div>
  )
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<DateRange | undefined>(undefined);
  const [transactionToEdit, setTransactionToEdit] = useState<Transaction | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { toast } = useToast();

  const handleTransactionUpdate = (updatedTransaction: Transaction) => {
    const updatedTransactions = transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t);
    setTransactions(updatedTransactions);
    initialTransactions.splice(0, initialTransactions.length, ...updatedTransactions); // Update the source data
    toast({ title: "Sukses", description: "Transaksi berhasil diperbarui." });
    setIsEditOpen(false);
  };

  const handleTransactionDelete = (transactionId: string) => {
      const updatedTransactions = transactions.filter(t => t.id !== transactionId);
      setTransactions(updatedTransactions);
      initialTransactions.splice(0, initialTransactions.length, ...updatedTransactions); // Update the source data
      toast({ title: "Sukses", description: "Transaksi berhasil dihapus." });
      setIsEditOpen(false);
  };

  const filteredTransactions = useMemo(() => {
    return transactions
    .filter(transaction => {
      const typeMatch = typeFilter === 'all' || transaction.type === typeFilter;
      const categoryMatch = categoryFilter === 'all' || transaction.category === categoryMatch;
      const dateMatch = !dateFilter || (
        (!dateFilter.from || new Date(transaction.date) >= dateFilter.from) &&
        (!dateFilter.to || new Date(transaction.date) <= dateFilter.to)
      );
      return typeMatch && categoryMatch && dateMatch;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, typeFilter, categoryFilter, dateFilter]);

  const resetFilters = () => {
    setTypeFilter('all');
    setCategoryFilter('all');
    setDateFilter(undefined);
  }

  const openEditDialog = (transaction: Transaction) => {
    setTransactionToEdit(transaction);
    setIsEditOpen(true);
  }

  return (
    <div className="flex h-full flex-col gap-6">
        <header className="flex items-center justify-between">
            <div>
                <h1 className="text-heading-2">Semua Transaksi</h1>
                <p className="text-muted-foreground">Lihat dan kelola semua catatan keuangan Anda.</p>
            </div>
             <Button asChild size="icon">
                <Link href="/add">
                    <Plus />
                </Link>
            </Button>
        </header>
        <div className="flex-1 overflow-y-auto">
            <Card>
            <CardContent className="pt-6">
                <TransactionFilters 
                    onTypeChange={setTypeFilter}
                    onCategoryChange={setCategoryFilter}
                    onDateChange={setDateFilter}
                    onReset={resetFilters}
                />
                <div className="rounded-md">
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
                        <TableRow key={transaction.id} onClick={() => openEditDialog(transaction)} className="cursor-pointer">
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

        {/* Edit Dialog */}
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Ubah Transaksi</DialogTitle>
                </DialogHeader>
                {transactionToEdit && (
                  <>
                    <AddTransactionForm 
                        transaction={transactionToEdit}
                        onSubmit={handleTransactionUpdate} 
                        onCancel={() => setIsEditOpen(false)}
                    />
                    <DialogFooter className="sm:justify-start pt-4">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                             <Button
                                variant="destructive"
                                className="w-full sm:w-auto"
                            >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Hapus Transaksi
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Anda yakin?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Tindakan ini tidak dapat diurungkan. Ini akan menghapus data transaksi secara permanen.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Batal</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleTransactionDelete(transactionToEdit.id)}>
                                Hapus
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                    </DialogFooter>
                  </>
                )}
            </DialogContent>
        </Dialog>

    </div>
  );
}
