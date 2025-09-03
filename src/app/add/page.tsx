
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { AddTransactionForm } from '@/components/add-transaction-dialog';
import { transactions, Transaction } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function AddTransactionPage() {
    const { toast } = useToast();
    const router = useRouter();
    
    const handleAddTransaction = (data: Transaction) => {
        transactions.unshift(data);
        
        toast({
          title: 'Sukses',
          description: `Transaksi baru telah ditambahkan.`,
        });
        
        router.push('/');
      }

    return (
        <div className="flex flex-col gap-6">
            <header>
                <h1 className="text-2xl font-bold tracking-tight">Tambah Transaksi</h1>
                <p className="text-muted-foreground">Catat pemasukan atau pengeluaran baru.</p>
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
