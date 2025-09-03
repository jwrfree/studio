
'use client';

import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerClose } from '@/components/ui/drawer';
import { AddTransactionForm } from '@/components/add-transaction-dialog';
import type { Transaction } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { createContext, useContext, useState, ReactNode } from 'react';
import { Button } from '../ui/button';
import { X } from 'lucide-react';
import { useTransactions } from '@/context/transaction-context';

const DrawerContext = createContext<{
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}>({
  isOpen: false,
  setIsOpen: () => {},
});

export function useAddTransactionDrawer() {
    return useContext(DrawerContext);
}

export function AddTransactionDrawer({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const { addTransaction } = useTransactions();

  const handleAddTransaction = async (data: Omit<Transaction, 'id' | 'date'> & { date: Date }) => {
    try {
      await addTransaction(data);
      toast({
        title: `${data.type === 'income' ? 'Pemasukan' : 'Pengeluaran'} dicatat`,
        description: `'${data.description}' sebesar Rp${data.amount.toLocaleString('id-ID')} telah disimpan.`,
      });
      setIsOpen(false);
    } catch (error) {
      console.error("Failed to add transaction:", error);
      toast({
        title: 'Gagal menambahkan transaksi',
        description: 'Terjadi kesalahan. Silakan coba lagi.',
        variant: 'destructive',
      });
    }
  };

  return (
    <DrawerContext.Provider value={{ isOpen, setIsOpen }}>
        <Drawer open={isOpen} onOpenChange={setIsOpen} snapPoints={[0.9]} modal={false}>
            {children}
            <DrawerContent className="max-w-lg mx-auto">
                <DrawerHeader className="text-left">
                    <DrawerTitle>Catat Transaksi</DrawerTitle>
                    <DrawerDescription>Isi detail pemasukan atau pengeluaran Anda.</DrawerDescription>
                    <DrawerClose asChild>
                        <Button variant="ghost" size="icon" className="absolute right-4 top-3">
                        <X className="h-4 w-4" />
                        </Button>
                    </DrawerClose>
                </DrawerHeader>
                <AddTransactionForm
                    onSubmit={handleAddTransaction}
                    onCancel={() => setIsOpen(false)}
                />
            </DrawerContent>
        </Drawer>
    </DrawerContext.Provider>
  );
}
