'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { wallets, assets, liabilities } from '@/lib/data';
import { Landmark, ShieldAlert, TrendingUp, TrendingDown } from 'lucide-react';
import { Separator } from '../ui/separator';

export function NetWorthCard() {
  const { netWorth, totalAssets, totalLiabilities } = useMemo(() => {
    const totalWalletBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0);
    const totalAssetValue = assets.reduce((sum, asset) => sum + asset.currentValue, 0);
    const totalLiabilityValue = liabilities.reduce((sum, liability) => sum + (liability.totalAmount - liability.paidAmount), 0);
    
    const totalAssets = totalWalletBalance + totalAssetValue;
    const netWorth = totalAssets - totalLiabilityValue;

    return { netWorth, totalAssets, totalLiabilities: totalLiabilityValue };
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Kekayaan Bersih</CardTitle>
        <CardDescription>Gambaran besar kondisi finansial Anda.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center mb-4">
            <p className="text-sm text-muted-foreground">Total Kekayaan Bersih</p>
            <p className="text-3xl font-bold text-primary">Rp{netWorth.toLocaleString('id-ID')}</p>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-4 pt-4 text-center">
            <div>
                <div className="flex items-center justify-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <p className="text-sm font-medium text-muted-foreground">Total Aset</p>
                </div>
                <p className="font-semibold">Rp{totalAssets.toLocaleString('id-ID')}</p>
            </div>
             <div>
                <div className="flex items-center justify-center gap-2">
                    <TrendingDown className="h-4 w-4 text-red-500" />
                    <p className="text-sm font-medium text-muted-foreground">Total Liabilitas</p>
                </div>
                <p className="font-semibold">Rp{totalLiabilities.toLocaleString('id-ID')}</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
