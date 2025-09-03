'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { VerdeCapLogo } from '@/components/icons';
import { navItems } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarContent className="flex flex-col">
        <SidebarHeader className="border-b border-sidebar-border">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <VerdeCapLogo className="h-7 w-7 text-sidebar-foreground" />
              <span className="text-lg font-semibold text-sidebar-foreground">VerdeCap</span>
            </Link>
             <SidebarTrigger className="hidden md:flex text-sidebar-foreground hover:bg-sidebar-accent" />
          </div>
        </SidebarHeader>
        <SidebarMenu className="flex-1 p-4">
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label, side: 'right' }}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <Separator className="my-2 bg-sidebar-border" />
        <SidebarFooter className="p-4">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://picsum.photos/100" alt="@shadcn" data-ai-hint="person" />
              <AvatarFallback>VC</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-semibold text-sidebar-foreground">User Name</span>
              <span className="text-xs text-sidebar-foreground/70">user@verdec.app</span>
            </div>
          </div>
        </SidebarFooter>
      </SidebarContent>
    </Sidebar>
  );
}
