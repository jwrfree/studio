
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/data';
import { cn } from '@/lib/utils';
import { AddTransactionDialog } from '@/components/add-transaction-dialog';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export function BottomNavbar() {
  const pathname = usePathname();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const mainNavItems = navItems.filter(item => !['Dompet', 'Pengaturan'].includes(item.label));

  return (
    <>
      <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-card/95 backdrop-blur-sm border-t">
        <div className="grid h-full grid-cols-5 max-w-lg mx-auto">
          {mainNavItems.slice(0, 2).map((item) => (
             <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'inline-flex flex-col items-center justify-center font-medium px-2 group',
                   pathname === item.href ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <item.icon className="w-6 h-6 mb-1" />
                <span className="text-xs">{item.label}</span>
              </Link>
          ))}
          <div className="flex items-center justify-center">
            <Button size="icon" className="w-14 h-14 rounded-full shadow-lg -translate-y-5 bg-primary hover:bg-primary/90" onClick={() => setIsDialogOpen(true)}>
                <Plus className="w-7 h-7" />
            </Button>
          </div>
          {mainNavItems.slice(2).map((item) => (
             <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'inline-flex flex-col items-center justify-center font-medium px-2 group',
                   pathname === item.href ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <item.icon className="w-6 h-6 mb-1" />
                <span className="text-xs">{item.label}</span>
              </Link>
          ))}
        </div>
      </div>
      <AddTransactionDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  );
}
