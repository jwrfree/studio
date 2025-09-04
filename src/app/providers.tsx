
'use client';

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from "react";
import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from '@/components/theme-provider';
import { AuthProvider } from '@/context/auth-context';
import { TransactionProvider } from '@/context/transaction-context';
import { HeaderProvider } from '@/context/header-context';

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  
  return (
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
                    {children}
                </HeaderProvider>
            </TransactionProvider>
            </AuthProvider>
        </ThemeProvider>
        </QueryClientProvider>
    </SessionProvider>
  );
}
