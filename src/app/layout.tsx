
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
  const { currentUser, loading } = useAuth();
  const pathname = usePathname();
  
  // If we are on the login page, just render the content directly.
  const isLoginPage = pathname === '/login';
  if (isLoginPage) {
    return <>{children}</>;
  }
  
  // While the auth state is loading, or if there's no user,
  // we can show a loader or nothing, but we must not render the main layout.
  // The page itself will handle the redirect.
  if (loading || !currentUser) {
    return null;
  }

  // If we have a user and are not on the login page, render the full app shell.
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
