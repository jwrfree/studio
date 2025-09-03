
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/data';
import { cn } from '@/lib/utils';
import { PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { AddTransactionDialog } from '@/components/add-transaction-dialog';

export function BottomNavbar() {
  const pathname = usePathname();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const mainNavItems = navItems.filter(item => ['Dasbor', 'Transaksi', 'Anggaran', 'Laporan'].includes(item.label));

  return (
    <>
      <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-card border-t border-border">
        <div className="grid h-full max-w-lg grid-cols-5 mx-auto font-medium">
          {mainNavItems.slice(0, 2).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'inline-flex flex-col items-center justify-center px-5 hover:bg-muted dark:hover:bg-muted/50 group',
                pathname === item.href ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <item.icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </Link>
          ))}
          <div className="flex items-center justify-center">
            <button
              onClick={() => setIsDialogOpen(true)}
              className="inline-flex items-center justify-center w-12 h-12 text-white bg-primary rounded-full shadow-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              aria-label="Tambah transaksi baru"
            >
              <PlusCircle className="w-6 h-6" />
            </button>
          </div>
          {mainNavItems.slice(2, 4).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'inline-flex flex-col items-center justify-center px-5 hover:bg-muted dark:hover:bg-muted/50 group',
                pathname === item.href ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <item.icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
      <AddTransactionDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  );
}
