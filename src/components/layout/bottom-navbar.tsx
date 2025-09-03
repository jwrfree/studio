
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Home, ArrowRightLeft, PlusCircle, BarChart, Settings, Wallet, Landmark, ShieldAlert } from 'lucide-react';

const mainNavItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/transactions', label: 'Transaksi', icon: ArrowRightLeft },
  { href: '/add', label: 'Tambah', icon: PlusCircle },
  { href: '/reports', label: 'Laporan', icon: BarChart },
  { href: '/wallets', label: 'Dompet', icon: Wallet },
];

export function BottomNavbar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full bg-card/95 backdrop-blur-sm"
         style={{ paddingBottom: 'env(safe-area-inset-bottom)'}}>
      <div className="grid h-16 max-w-lg grid-cols-5 mx-auto">
        {mainNavItems.map((item) => {
          const isActive = (pathname === '/' && item.href === '/') || (item.href !== '/' && pathname.startsWith(item.href));
          return (
           <Link
              key={item.label}
              href={item.href}
              className={cn(
                'inline-flex flex-col items-center justify-center font-medium px-2 group',
                 isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className={cn("w-6 h-6 mb-1")} />
              <span className="text-xs">{item.label}</span>
            </Link>
        )})}
      </div>
    </div>
  );
}
