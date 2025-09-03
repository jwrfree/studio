
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Home, ArrowRightLeft, LayoutGrid, Plus } from 'lucide-react';
import { Button } from '../ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { AddTransactionForm } from '../add-transaction-dialog';
import { transactions, Transaction } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';


const mainNavItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/transactions', label: 'Transaksi', icon: ArrowRightLeft },
];

const moreNavItem = { href: '/more', label: 'Lainnya', icon: LayoutGrid };

export function BottomNavbar() {
  const pathname = usePathname();
  const { toast } = useToast();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleAddTransaction = (data: Transaction) => {
    transactions.unshift(data);
    toast({
      title: 'Sukses',
      description: `Transaksi baru telah ditambahkan.`,
    });
    setIsAddOpen(false);
  }

  const navItems = [
    { href: '/', label: 'Dashboard', icon: Home },
    { href: '/transactions', label: 'Transaksi', icon: ArrowRightLeft },
    // Placeholder for the center button
    { href: '#', label: 'Add', icon: Plus },
    { href: '/more', label: 'Lainnya', icon: LayoutGrid },
  ];

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full bg-card/95 backdrop-blur-sm"
         style={{ paddingBottom: 'env(safe-area-inset-bottom)'}}>
      <div className="grid h-16 max-w-lg grid-cols-4 mx-auto items-center">
        {navItems.map((item, index) => {
           // Center button handling
          if (index === 2) {
            return (
              <div key="add-button" className="flex items-center justify-center -mt-8">
                <Drawer open={isAddOpen} onOpenChange={setIsAddOpen}>
                  <DrawerTrigger asChild>
                      <Button size="icon" className="h-16 w-16 rounded-full shadow-lg border-4 border-background">
                          <Plus className="h-7 w-7" />
                      </Button>
                  </DrawerTrigger>
                  <DrawerContent>
                       <DrawerHeader>
                          <DrawerTitle>Tambah Transaksi</DrawerTitle>
                      </DrawerHeader>
                      <div className="p-4">
                          <AddTransactionForm 
                              onSubmit={handleAddTransaction}
                              onCancel={() => setIsAddOpen(false)}
                          />
                      </div>
                  </DrawerContent>
                 </Drawer>
              </div>
            );
          }

          const isMoreItem = item.href === '/more';
          const isDashboard = item.href === '/';

          // Determine if the link is active
          const isActive = isDashboard 
            ? pathname === '/' 
            : (pathname.startsWith(item.href) && item.href !== '/') || (isMoreItem && (
                pathname === '/more' || 
                pathname === '/reports' || 
                pathname === '/budgets' || 
                pathname === '/assets' || 
                pathname === '/liabilities' || 
                pathname === '/wallets' || 
                pathname === '/settings'
            ));

          return (
           <Link
              key={item.label}
              href={item.href}
              className={cn(
                'inline-flex flex-col items-center justify-center font-medium px-2 group h-full',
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
