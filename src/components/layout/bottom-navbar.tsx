
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/data';
import { cn } from '@/lib/utils';
import { AddTransactionDialog } from '@/components/add-transaction-dialog';
import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

export function BottomNavbar() {
  const pathname = usePathname();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const mainNavItems = navItems.filter(item => ['Dasbor', 'Transaksi', 'Anggaran', 'Laporan'].includes(item.label));
  const middleIndex = Math.floor(mainNavItems.length / 2);
  
  const navLinks = mainNavItems.map((item, index) => (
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
  ));
  
  navLinks.splice(middleIndex, 0, (
      <button
        key="add-transaction"
        onClick={() => setIsDialogOpen(true)}
        className="inline-flex flex-col items-center justify-center px-5 text-primary group"
      >
        <PlusCircle className="w-8 h-8 mb-1" />
        <span className="text-xs text-muted-foreground">Tambah</span>
      </button>
  ));


  return (
    <>
      <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-card border-t border-border">
        <div className="grid h-full max-w-lg grid-cols-5 mx-auto font-medium">
          {navLinks}
        </div>
      </div>
      <AddTransactionDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  );
}
