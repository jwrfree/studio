
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Home, ArrowRightLeft, PlusCircle, BarChart, Settings } from 'lucide-react';

const mainNavItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/transactions', label: 'Transactions', icon: ArrowRightLeft },
  { href: '/add', label: 'Add', icon: PlusCircle },
  { href: '/reports', label: 'Reports', icon: BarChart },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function BottomNavbar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-card/95 backdrop-blur-sm border-t">
      <div className="grid h-full grid-cols-5 max-w-lg mx-auto">
        {mainNavItems.map((item) => {
          const isActive = (pathname === '/' && item.href === '/') || (pathname.startsWith(item.href) && item.href !== '/');
          return (
           <Link
              key={item.label}
              href={item.href}
              className={cn(
                'inline-flex flex-col items-center justify-center font-medium px-2 group',
                 isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className={cn("w-6 h-6 mb-1", item.href === '/add' && "h-7 w-7")} />
              <span className="text-xs">{item.label}</span>
            </Link>
        )})}
      </div>
    </div>
  );
}
