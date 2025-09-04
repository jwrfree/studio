'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Home, ArrowRightLeft, PiggyBank, LayoutGrid, Plus } from 'lucide-react';
import { useAddTransactionDrawer } from '../dashboard/add-transaction-drawer';

const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/transactions', label: 'Transaksi', icon: ArrowRightLeft },
    { href: '/add', label: 'Tambah', icon: Plus, isCentral: true },
    { href: '/budgets', label: 'Anggaran', icon: PiggyBank },
    { href: '/more', label: 'Lainnya', icon: LayoutGrid },
];

const morePages = ['/reports', '/assets', '/liabilities', '/wallets', '/settings'];

export function BottomNavbar() {
  const pathname = usePathname();
  const { setIsOpen } = useAddTransactionDrawer();

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full bg-card/95 backdrop-blur-sm"
         style={{ paddingBottom: 'env(safe-area-inset-bottom)'}}>
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 font-medium">
        {navItems.map((item) => {
            if (item.isCentral) {
                return (
                    <div key={item.label} className="flex items-center justify-center">
                        <button
                            type="button"
                            onClick={() => setIsOpen(true)}
                            className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg -translate-y-4"
                        >
                            <item.icon className="h-7 w-7" />
                            <span className="sr-only">{item.label}</span>
                        </button>
                    </div>
                );
            }

            let isActive = false;
            if (item.href === '/dashboard') {
                isActive = pathname === '/dashboard';
            } else if (item.href === '/more') {
                isActive = pathname === '/more' || morePages.some(p => pathname.startsWith(p));
            } else {
                isActive = pathname.startsWith(item.href);
            }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                  'inline-flex h-full flex-col items-center justify-center px-2 group',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="h-6 w-6 mb-1" />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
