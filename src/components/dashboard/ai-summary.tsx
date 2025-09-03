
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { financialSummary } from '@/ai/flows/financial-summary-flow';
import { useEffect, useState } from 'react';
import { Skeleton } from '../ui/skeleton';
import type { FinancialSummaryOutput } from '@/lib/types';
import { useTransactions } from '@/context/transaction-context';

export function AISummary() {
  const { transactions } = useTransactions();
  const [summary, setSummary] = useState<FinancialSummaryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getSummary = async () => {
      try {
        setIsLoading(true);
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        const recentTransactions = transactions.filter(t => new Date(t.date) > oneMonthAgo);
        const result = await financialSummary(recentTransactions);
        setSummary(result);
      } catch (error) {
        console.error('Failed to get AI summary:', error);
        setSummary({
          summary: "Gagal memuat ringkasan.",
          topCategory: "-",
          suggestion: "Terjadi kesalahan saat menghubungi asisten AI."
        });
      } finally {
        setIsLoading(false);
      }
    };

    getSummary();
  }, [transactions]);


  return (
    <Card className="bg-accent/50 dark:bg-accent/20 border-primary/20">
      <CardHeader className="flex flex-row items-start gap-4 space-y-0">
         <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
            <CardTitle>Ringkasan Cerdas AI</CardTitle>
            <CardDescription>Asisten keuangan menganalisis data Anda.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
            <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-full" />
            </div>
        ) : (
            <div className="space-y-2 text-body-sm">
                <p>{summary?.summary}</p>
                <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">Kategori Terbesar:</span> {summary?.topCategory}
                </p>
                <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">Saran Cerdas:</span> {summary?.suggestion}
                </p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
