
'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { wallets, assets, liabilities } from '@/lib/data';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Separator } from '../ui/separator';
import { useTransactions } from '@/context/transaction-context';

export function NetWorthCard() {
  const { transactions } = useTransactions();
  const { netWorth, totalAssets, totalLiabilities } = useMemo(() => {
    const calculatedWallets = wallets.map(wallet => {
        const balance = wallet.initialBalance +
          transactions
            .filter(t => t.wallet === wallet.name && t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0) -
          transactions
            .filter(t => t.wallet === wallet.name && t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);
        return { ...wallet, balance };
    });
    
    const totalWalletBalance = calculatedWallets.reduce((sum, wallet) => sum + wallet.balance, 0);
    const totalAssetValue = assets.reduce((sum, asset) => sum + asset.currentValue, 0);
    const totalLiabilityValue = liabilities.reduce((sum, liability) => sum + (liability.totalAmount - liability.paidAmount), 0);
    
    const totalAssets = totalWalletBalance + totalAssetValue;
    const netWorth = totalAssets - totalLiabilityValue;

    return { netWorth, totalAssets, totalLiabilities: totalLiabilityValue };
  }, [wallets, assets, liabilities, transactions]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Kekayaan Bersih</CardTitle>
        <CardDescription>Selisih antara total aset dan liabilitas Anda.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center mb-4">
            <p className="text-body-sm text-muted-foreground">Kekayaan Bersih Anda</p>
            <p className="text-3xl font-bold text-primary">Rp{netWorth.toLocaleString('id-ID')}</p>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-4 pt-4 text-center">
            <div>
                <div className="flex items-center justify-center gap-2">
                    <TrendingUp className="h-4 w-4 text-success" />
                    <p className="text-body-sm font-medium text-muted-foreground">Total Aset</p>
                </div>
                <p className="text-heading-3">Rp{totalAssets.toLocaleString('id-ID')}</p>
            </div>
             <div>
                <div className="flex items-center justify-center gap-2">
                    <TrendingDown className="h-4 w-4 text-destructive" />
                    <p className="text-body-sm font-medium text-muted-foreground">Total Liabilitas</p>
                </div>
                <p className="text-heading-3">Rp{totalLiabilities.toLocaleString('id-ID')}</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
