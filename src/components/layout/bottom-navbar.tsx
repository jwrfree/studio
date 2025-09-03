'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Home, ArrowRightLeft, PiggyBank, LayoutGrid } from 'lucide-react';

const navItems = [
    { href: '/', label: 'Dashboard', icon: Home },
    { href: '/transactions', label: 'Transaksi', icon: ArrowRightLeft },
    { href: '/budgets', label: 'Anggaran', icon: PiggyBank },
    { href: '/more', label: 'Lainnya', icon: LayoutGrid },
];

export function BottomNavbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full border-t bg-card/95 backdrop-blur-sm"
         style={{ paddingBottom: 'env(safe-area-inset-bottom)'}}>
      <div className="grid h-16 max-w-lg grid-cols-4 mx-auto font-medium">
        {navItems.map((item) => {
            const isDashboard = item.href === '/';
            // A page is active if the current path is exactly the item's href,
            // or if it's not the dashboard and the path starts with the item's href.
            const isActive = isDashboard ? pathname === '/' : pathname.startsWith(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                  'inline-flex flex-col items-center justify-center px-2 group h-full',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className={cn("w-6 h-6 mb-1")} />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
