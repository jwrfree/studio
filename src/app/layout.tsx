
'use client';

import type { Viewport } from 'next';
import { SessionProvider } from 'next-auth/react';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { BottomNavbar } from '@/components/layout/bottom-navbar';
import { ThemeProvider } from '@/components/theme-provider';
import { AddTransactionDrawer } from '@/components/dashboard/add-transaction-drawer';
import { TransactionProvider } from '@/context/transaction-context';
import { AuthProvider, useAuth } from '@/context/auth-context';
import { usePathname } from 'next/navigation';
import { MainHeader } from '@/components/layout/main-header';
import PageTransition from '@/components/layout/page-transition';
import { HeaderProvider } from '@/context/header-context';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { cn } from '@/lib/utils';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});


const AppContent = ({ children }: { children: React.ReactNode }) => {
  const { currentUser, loading } = useAuth();
  const pathname = usePathname();
  
  const noAppShellRoutes = ['/login', '/welcome'];
  const isAppShellDisabled = noAppShellRoutes.includes(pathname);


  // If on the login or welcome page, just render the content directly without the app shell.
  if (isAppShellDisabled) {
    return <>{children}</>;
  }
  
  // If not on a disabled page and we have a user, render the full app shell.
  if (!loading && currentUser) {
    return (
        <AddTransactionDrawer>
          <div className="relative flex h-dvh w-screen flex-col bg-background">
            <div className="mx-auto flex h-full w-full max-w-lg flex-col">
                <MainHeader />
                <main className="flex-1 overflow-y-auto pb-28 pt-16">
                  <PageTransition>{children}</PageTransition>
                </main>
                <BottomNavbar />
            </div>
          </div>
        </AddTransactionDrawer>
    );
  }

  // This handles the case where the user is not logged in but tries to access a protected page.
  // The page component itself (e.g., dashboard/page.tsx) will handle the redirect logic.
  // It also shows the page's loading skeleton.
  return <>{children}</>;
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <html lang="en" suppressHydrationWarning>
       <head>
        <title>Verde 2.0</title>
        <meta name="description" content="Your personal finance companion, redesigned." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#FFFFFF" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className={cn("antialiased font-sans", jakarta.variable)}>
        <SessionProvider>
           <QueryClientProvider client={queryClient}>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
              <AuthProvider>
                <TransactionProvider>
                    <HeaderProvider>
                        <AppContent>{children}</AppContent>
                    </HeaderProvider>
                </TransactionProvider>
              </AuthProvider>
              <Toaster />
            </ThemeProvider>
          </QueryClientProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
