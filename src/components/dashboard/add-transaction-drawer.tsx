
'use client';

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { AddTransactionForm } from '@/components/add-transaction-dialog';
import { transactions } from '@/lib/data';
import type { Transaction } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export function AddTransactionDrawer() {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const handleAddTransaction = (data: Omit<Transaction, 'id'>) => {
    const newTransaction = {
      id: new Date().toISOString(),
      ...data,
    };
    transactions.unshift(newTransaction);
    
    toast({
      title: 'Sukses',
      description: `Transaksi baru telah ditambahkan.`,
    });
    setIsOpen(false);
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <Button
          size="icon"
          className="fixed bottom-24 right-6 h-16 w-16 rounded-full shadow-lg"
           style={{
                right: 'max(env(safe-area-inset-right), 1.5rem)',
                bottom: 'calc(4.5rem + env(safe-area-inset-bottom))',
           }}
        >
          <Plus className="h-8 w-8" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Tambah Transaksi</DrawerTitle>
        </DrawerHeader>
        <div className="p-4">
          <AddTransactionForm
            onSubmit={handleAddTransaction}
            onCancel={() => setIsOpen(false)}
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
