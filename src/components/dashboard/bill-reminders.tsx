'use client';

import { bills, Bill } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, CheckCircle2 } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { id } from 'date-fns/locale';

const DueDateBadge = ({ dueDate }: { dueDate: Date }) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const daysUntilDue = differenceInDays(dueDate, today);

    if (daysUntilDue < 0) {
        return <Badge variant="destructive">Terlambat {-daysUntilDue} hari</Badge>;
    }
    if (daysUntilDue === 0) {
        return <Badge variant="destructive">Jatuh Tempo Hari Ini</Badge>;
    }
    if (daysUntilDue <= 3) {
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300">Jatuh tempo dalam {daysUntilDue} hari</Badge>;
    }
    return <Badge variant="outline">Jatuh tempo dalam {daysUntilDue} hari</Badge>;
}

export function BillReminders() {
  const upcomingBills = bills.sort((a,b) => a.dueDate.getTime() - b.dueDate.getTime());

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Pengingat Tagihan</CardTitle>
          <CardDescription>Pembayaran mendatang yang perlu Anda lakukan.</CardDescription>
        </div>
         <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5 text-primary" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingBills.map((bill: Bill) => (
            <div key={bill.id} className="flex items-center justify-between p-2 rounded-lg transition-colors hover:bg-muted/50">
              <div className="flex items-center gap-4">
                 <div className={`flex h-10 w-10 items-center justify-center rounded-full ${bill.isPaid ? 'bg-green-100' : 'bg-red-100'} dark:bg-opacity-20`}>
                    {bill.isPaid ? 
                        <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" /> : 
                        <Bell className="h-5 w-5 text-red-600 dark:text-red-400" />
                    }
                </div>
                <div>
                  <p className="font-medium">{bill.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Jatuh tempo pada {format(bill.dueDate, 'dd MMM yyyy', { locale: id })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-lg">Rp{bill.amount.toLocaleString('id-ID')}</p>
                {bill.isPaid ? <Badge variant="outline" className="border-green-500 text-green-600 dark:text-green-400">Lunas</Badge> : <DueDateBadge dueDate={bill.dueDate} />}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
