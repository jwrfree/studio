
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AddTransactionForm } from '@/components/add-transaction-dialog';
import { transactions } from '@/lib/data';
import type { Transaction } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function AddTransactionPage() {
    const { toast } = useToast();
    const router = useRouter();
    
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
        
        router.push('/transactions');
      }

    return (
        <div className="flex flex-col gap-6">
            <header className="flex items-center gap-4">
                 <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Tambah Transaksi</h1>
                    <p className="text-muted-foreground">Catat pemasukan atau pengeluaran baru.</p>
                </div>
            </header>
            <Card>
                <CardContent className="pt-6">
                    <AddTransactionForm 
                        onSubmit={handleAddTransaction}
                        onCancel={() => router.back()}
                    />
                </CardContent>
            </Card>
        </div>
    )
}
