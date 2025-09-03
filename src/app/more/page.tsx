
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { ChevronRight, BarChart, Landmark, ShieldAlert, Wallet, Settings } from 'lucide-react';
import Link from 'next/link';

const menuItems = [
    { href: '/reports', label: 'Laporan', icon: BarChart },
    { href: '/assets', label: 'Aset', icon: Landmark },
    { href: '/liabilities', label: 'Liabilitas', icon: ShieldAlert },
    { href: '/wallets', label: 'Dompet', icon: Wallet },
    { href: '/settings', label: 'Pengaturan', icon: Settings },
];

export default function MorePage() {
  return (
    <div className="flex h-full flex-col gap-6">
      <header>
        <h1 className="text-heading-2">Lainnya</h1>
        <p className="text-muted-foreground">Kelola keuangan Anda lebih lanjut.</p>
      </header>
      <div className="flex-1 overflow-y-auto">
        <Card>
            <CardContent className="p-2">
                <div className="space-y-1">
                {menuItems.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className="flex items-center justify-between p-3 rounded-lg transition-colors hover:bg-muted/50"
                    >
                        <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                <item.icon className="h-5 w-5 text-primary" />
                            </div>
                            <span className="font-medium">{item.label}</span>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </Link>
                ))}
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
