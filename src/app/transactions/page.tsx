
'use client';

import { useState, useMemo } from 'react';
import { categories } from '@/lib/data';
import type { Category, Transaction } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
import { ArrowDown, ArrowUp, Trash2, Filter, ArrowRightLeft, Pencil, Loader2 } from 'lucide-react';
import { TransactionFilterDrawer } from '@/components/transactions/transaction-filter-drawer';
import type { DateRange } from "react-day-picker";
import { useToast } from '@/hooks/use-toast';
import { useTransactions } from '@/context/transaction-context';
import { Timestamp } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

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

const TransactionRowSkeleton = () => (
    <TableRow>
        <TableCell className="p-3">
            <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-lg" />
                <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                </div>
                <Skeleton className="h-5 w-20" />
            </div>
        </TableCell>
        <TableCell className="p-0 pr-3 w-20"></TableCell>
    </TableRow>
);


export default function TransactionsPage() {
  const { transactions, updateTransaction, deleteTransaction, loading } = useTransactions();
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<DateRange | undefined>(undefined);
  const [transactionToEdit, setTransactionToEdit] = useState<Transaction | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { toast } = useToast();

  const handleTransactionUpdate = async (updatedTransaction: Transaction) => {
    try {
      await updateTransaction(updatedTransaction);
      toast({ title: "Transaksi diperbarui" });
      setIsEditOpen(false);
    } catch (error) {
        console.error("Failed to update transaction:", error);
        toast({ title: "Gagal memperbarui transaksi", variant: 'destructive' });
    }
  };

  const handleTransactionDelete = async (transactionId: string) => {
    try {
        await deleteTransaction(transactionId);
        toast({ title: "Transaksi dihapus" });
        if (isEditOpen) {
          setIsEditOpen(false);
        }
    } catch (error) {
        console.error("Failed to delete transaction:", error);
        toast({ title: "Gagal menghapus transaksi", variant: 'destructive' });
    }
  };
  
  const getDate = (date: Date | Timestamp): Date => {
      return date instanceof Timestamp ? date.toDate() : date;
  }

  const filteredTransactions = useMemo(() => {
    return transactions
    .filter(transaction => {
      const typeMatch = typeFilter === 'all' || transaction.type === typeFilter;
      const categoryMatch = categoryFilter === 'all' || transaction.category === categoryMatch;
      const dateMatch = !dateFilter || (
        (!dateFilter.from || getDate(transaction.date) >= dateFilter.from) &&
        (!dateFilter.to || getDate(transaction.date) <= dateFilter.to)
      );
      return typeMatch && categoryMatch && dateMatch;
    })
    .sort((a, b) => getDate(b.date).getTime() - getDate(a.date).getTime());
  }, [transactions, typeFilter, categoryFilter, dateFilter]);

  const openEditDialog = (transaction: Transaction) => {
    setTransactionToEdit(transaction);
    setIsEditOpen(true);
  }

  return (
    <>
      <div className="px-4">
          {loading ? (
             <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableBody>
                            {Array.from({ length: 5 }).map((_, i) => <TransactionRowSkeleton key={i} />)}
                        </TableBody>
                    </Table>
                </CardContent>
             </Card>
          ) : filteredTransactions.length > 0 ? (
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableBody>
                    {filteredTransactions.map((transaction) => (
                      <TableRow key={transaction.id} className="group">
                        <TableCell className="p-3" onClick={() => openEditDialog(transaction)}>
                          <div className="flex items-center gap-3">
                            <CategoryIcon categoryName={transaction.category} />
                            <div className="flex-1 cursor-pointer">
                              <p className="text-body-sm font-semibold">{transaction.description}</p>
                              <p className="text-caption text-muted-foreground">
                                {format(getDate(transaction.date), 'dd MMM yyyy, HH:mm', { locale: id })}
                              </p>
                            </div>
                            <div className={cn(
                                'text-body-sm font-semibold flex items-center justify-end gap-1 cursor-pointer',
                                transaction.type === 'income' ? 'text-success' : 'text-foreground'
                            )}>
                              {transaction.type === 'income' ? (
                                <ArrowUp className="h-4 w-4" />
                              ) : (
                                <ArrowDown className="h-4 w-4" />
                              )}
                              <span>Rp{transaction.amount.toLocaleString('id-ID')}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="p-0 pr-3 w-20">
                            <div className="flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => openEditDialog(transaction)}>
                                    <Pencil className="h-4 w-4" />
                                </Button>
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                        <AlertDialogTitle>Hapus transaksi ini?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Tindakan ini tidak dapat diurungkan dan akan menghapus data transaksi secara permanen.
                                        </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                        <AlertDialogCancel>Batal</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleTransactionDelete(transaction.id)}>
                                            Ya, Hapus
                                        </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </TableCell>                      
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-48">
              <p className="text-heading-3">Transaksi Tidak Ditemukan</p>
              <p className="text-body-sm">Coba sesuaikan filter Anda atau catat transaksi baru.</p>
            </div>
          )}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ubah Transaksi</DialogTitle>
          </DialogHeader>
          {transactionToEdit && (
            <AddTransactionForm
                transaction={transactionToEdit}
                onSubmit={handleTransactionUpdate}
                onCancel={() => setIsEditOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
