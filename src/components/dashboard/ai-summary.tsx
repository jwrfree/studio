
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { financialSummary } from '@/ai/flows/financial-summary-flow';
import { transactions } from '@/lib/data';

export async function AISummary() {
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
  const recentTransactions = transactions.filter(t => new Date(t.date) > oneMonthAgo);

  const summary = await financialSummary(recentTransactions);

  return (
    <Card className="bg-accent/50 dark:bg-accent/20 border-primary/20">
      <CardHeader className="flex flex-row items-start gap-4 space-y-0">
         <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
            <CardTitle className="text-base">Ringkasan AI</CardTitle>
            <CardDescription>Analisis cerdas dari asisten keuangan Anda.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm">
            <p>{summary.summary}</p>
            <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">Kategori Terbesar:</span> {summary.topCategory}
            </p>
             <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">Saran Cerdas:</span> {summary.suggestion}
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
