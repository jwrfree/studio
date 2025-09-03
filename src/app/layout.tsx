import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { BottomNavbar } from '@/components/layout/bottom-navbar';
import { ThemeProvider } from '@/components/theme-provider';
import { AddTransactionDrawer } from '@/components/dashboard/add-transaction-drawer';
import { TransactionProvider } from '@/context/transaction-context';
import { AuthProvider } from '@/context/auth-context';

export const metadata: Metadata = {
  title: 'Verde 2.0',
  description: 'Your personal finance companion, redesigned.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased font-sans">
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
          <AuthProvider>
            <TransactionProvider>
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
            </TransactionProvider>
          </AuthProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
