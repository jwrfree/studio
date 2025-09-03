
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

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full bg-card/95 backdrop-blur-sm"
         style={{ paddingBottom: 'env(safe-area-inset-bottom)'}}>
      <div className="grid h-16 max-w-lg grid-cols-5 mx-auto items-center">
        {mainNavItems.map((item) => {
          const isActive = (pathname === '/' && item.href === '/') || (item.href !== '/' && pathname.startsWith(item.href));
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
        
        {/* Add Button */}
        <div className="flex items-center justify-center">
           <Drawer open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DrawerTrigger asChild>
                <Button size="icon" className="h-14 w-14 rounded-full shadow-lg">
                    <Plus className="h-6 w-6" />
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
        
        {(() => {
            const item = moreNavItem;
            const isActive = pathname.startsWith(item.href);
             return (
                 <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                        'inline-flex flex-col items-center justify-center font-medium px-2 group h-full col-start-5',
                        isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                    )}
                    >
                    <item.icon className={cn("w-6 h-6 mb-1")} />
                    <span className="text-xs">{item.label}</span>
                </Link>
            )
        })()}

      </div>
    </div>
  );
}
