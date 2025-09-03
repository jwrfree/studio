
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { BottomNavbar } from '@/components/layout/bottom-navbar';
import { ThemeProvider } from '@/components/theme-provider';
import { AddTransactionDrawer } from '@/components/dashboard/add-transaction-drawer';

export const metadata: Metadata = {
  title: 'Verde 2.0',
  description: 'Your personal finance companion, redesigned.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-sans">
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <div className="relative flex h-dvh w-screen flex-col bg-background">
              <div className="mx-auto flex h-full w-full max-w-lg flex-col">
                  <main
                  className="flex-1 overflow-y-auto p-6"
                  style={{
                      paddingLeft: 'max(env(safe-area-inset-left), 1.5rem)',
                      paddingRight: 'max(env(safe-area-inset-right), 1.5rem)',
                      paddingTop: 'max(env(safe-area-inset-top), 1.5rem)',
                      paddingBottom: 'calc(1.5rem + 64px + env(safe-area-inset-bottom))',
                  }}
                  >
                    {children}
                  </main>
                  <BottomNavbar />
                  <AddTransactionDrawer />
              </div>
            </div>
            <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
