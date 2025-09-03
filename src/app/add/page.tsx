
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AddTransactionForm } from '@/components/add-transaction-dialog';

export default function AddTransactionPage() {
    return (
        <div className="flex flex-col gap-6">
            <header>
                <h1 className="text-2xl font-bold tracking-tight">Add Transaction</h1>
                <p className="text-muted-foreground">Record a new income or expense.</p>
            </header>
            <Card>
                <CardContent className="pt-6">
                    <AddTransactionForm />
                </CardContent>
            </Card>
        </div>
    )
}
