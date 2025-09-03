
'use client';

import { bills, Bill } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bell, CheckCircle2 } from 'lucide-react';
import { differenceInDays, startOfDay } from 'date-fns';

const DueDateBadge = ({ dueDate }: { dueDate: Date }) => {
    const today = startOfDay(new Date());
    const due = startOfDay(dueDate);
    const daysUntilDue = differenceInDays(due, today);

    if (daysUntilDue < 0) {
        return <Badge variant="destructive">Terlambat {-daysUntilDue} hari</Badge>;
    }
    if (daysUntilDue === 0) {
        return <Badge variant="destructive">Jatuh Tempo Hari Ini</Badge>;
    }
    if (daysUntilDue <= 3) {
        return <Badge variant="warning">Jatuh tempo dalam {daysUntilDue} hari</Badge>;
    }
    return <Badge variant="outline">Jatuh tempo {daysUntilDue} hari lagi</Badge>;
}

export function BillReminders() {
  const upcomingBills = bills
    .filter(b => !b.isPaid)
    .sort((a,b) => a.dueDate.getTime() - b.dueDate.getTime())
    .slice(0, 4);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pengingat Tagihan</CardTitle>
        <CardDescription>Jangan sampai ada tagihan yang terlewat.</CardDescription>
      </CardHeader>
      <CardContent>
        {upcomingBills.length > 0 ? (
          <div className="space-y-4">
            {upcomingBills.map((bill: Bill) => (
              <div key={bill.id} className="flex items-center justify-between p-2 -m-2 rounded-lg transition-colors hover:bg-muted/50">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Bell className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-body-sm font-medium">{bill.name}</p>
                    <p className="text-body-sm text-muted-foreground">
                      Rp{bill.amount.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <DueDateBadge dueDate={new Date(bill.dueDate)} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-8">
            <CheckCircle2 className="mx-auto h-12 w-12 text-success" />
            <p className="mt-4 text-body">Semua tagihan lunas!</p>
            <p className="text-body-sm">Tidak ada tagihan yang akan jatuh tempo.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
