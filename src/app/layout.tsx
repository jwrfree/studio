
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
import { MainHeader } from '@/components/layout/main-header';
import PageTransition from '@/components/layout/page-transition';
import { HeaderProvider } from '@/context/header-context';


const AppContent = ({ children }: { children: React.ReactNode }) => {
  const { currentUser, loading } = useAuth();
  const pathname = usePathname();
  
  const isLoginPage = pathname === '/login';

  // If on the login page, just render the content directly without the app shell.
  if (isLoginPage) {
    return <>{children}</>;
  }
  
  // If not on the login page and we have a user, render the full app shell.
  // The actual page component (e.g., DashboardPage) will handle the loading/redirect logic.
  if (!loading && currentUser) {
    return (
        <AddTransactionDrawer>
          <div className="relative flex h-dvh w-screen flex-col bg-background">
             {/* Abstract background shapes */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute left-[20%] top-[-20%] h-[40rem] w-[40rem] rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20 blur-3xl" />
                <div className="absolute right-[-10%] top-[40%] h-[30rem] w-[30rem] rounded-full bg-gradient-to-tr from-primary/10 to-chart-3/10 blur-3xl" />
            </div>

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

  // While loading, or if no user (and not on login page), the page itself 
  // (e.g., page.tsx) will render the appropriate UI (skeleton or trigger a redirect).
  // This ensures the page's logic runs.
  return <>{children}</>;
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
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#FFFFFF" />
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
                <HeaderProvider>
                    <AppContent>{children}</AppContent>
                </HeaderProvider>
            </TransactionProvider>
          </AuthProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
