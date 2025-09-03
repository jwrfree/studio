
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
        title: 'Sukses',
        description: `Transaksi baru telah berhasil ditambahkan.`,
      });
      setIsOpen(false);
    } catch (error) {
      console.error("Failed to add transaction:", error);
      toast({
        title: 'Gagal',
        description: 'Tidak dapat menambahkan transaksi. Coba lagi.',
        variant: 'destructive',
      });
    }
  };

  return (
    <DrawerContext.Provider value={{ isOpen, setIsOpen }}>
        <Drawer open={isOpen} onOpenChange={setIsOpen} snapPoints={[0.95]} modal={false}>
            {children}
            <DrawerContent className="max-w-lg mx-auto">
                <DrawerHeader className="text-left">
                    <DrawerTitle>Catat Transaksi Baru</DrawerTitle>
                    <DrawerDescription>Isi detail di bawah atau gunakan AI untuk mengisi otomatis dari teks.</DrawerDescription>
                    <DrawerClose asChild>
                        <Button variant="ghost" size="icon" className="absolute right-4 top-3">
                        <X className="h-4 w-4" />
                        </Button>
                    </DrawerClose>
                </DrawerHeader>
                <div className="h-[85dvh] overflow-y-auto">
                    <AddTransactionForm
                        onSubmit={handleAddTransaction}
                        onCancel={() => setIsOpen(false)}
                    />
                </div>
            </DrawerContent>
        </Drawer>
    </DrawerContext.Provider>
  );
}
