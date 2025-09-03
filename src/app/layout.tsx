
'use client';

import type { Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { BottomNavbar } from '@/components/layout/bottom-navbar';
import { ThemeProvider } from '@/components/theme-provider';
import { AddTransactionDrawer } from '@/components/dashboard/add-transaction-drawer';
import { TransactionProvider } from '@/context/transaction-context';
import { AuthProvider, useAuth } from '@/context/auth-context';
import { usePathname } from 'next/navigation';


const AppContent = ({ children }: { children: React.ReactNode }) => {
  const { currentUser } = useAuth();
  const pathname = usePathname();
  
  const isLoginPage = pathname === '/login';

  if (isLoginPage) {
    return <>{children}</>;
  }
  
  // Don't render the main layout if we're not logged in yet,
  // the page will handle the redirect.
  if (!currentUser) {
    return null;
  }

  return (
      <AddTransactionDrawer>
        <div className="relative flex h-dvh w-screen flex-col bg-background">
          <div className="mx-auto flex h-full w-full max-w-lg flex-col">
              <main className="flex-1 overflow-y-auto pb-20">
                {children}
              </main>
              <BottomNavbar />
          </div>
        </div>
      </AddTransactionDrawer>
  );
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
       <head>
        <title>Verde 2.0</title>
        <meta name="description" content="Your personal finance companion, redesigned." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
      </head>
      <body className="antialiased font-sans">
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
          <AuthProvider>
            <TransactionProvider>
              <AppContent>{children}</AppContent>
            </TransactionProvider>
          </AuthProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
