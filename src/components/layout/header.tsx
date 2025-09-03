'use client';

import { useState } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { AddTransactionSheet } from '@/components/add-transaction-sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/data';

export function AppHeader() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const isMobile = useIsMobile();
  const pathname = usePathname();

  const currentPage = navItems.find(item => item.href === pathname) ?? {label: 'Dashboard'};

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
        <div className="flex items-center gap-4">
          {isMobile && <SidebarTrigger />}
          <h1 className="text-xl font-semibold tracking-tight">{currentPage.label}</h1>
        </div>
        <Button onClick={() => setIsSheetOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Transaction
        </Button>
      </header>
      <AddTransactionSheet open={isSheetOpen} onOpenChange={setIsSheetOpen} />
    </>
  );
}
