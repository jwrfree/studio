
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { BalanceChart } from '@/components/dashboard/balance-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { BudgetSummary } from '@/components/dashboard/budget-summary';
import { BillReminders } from '@/components/dashboard/bill-reminders';
import { NetWorthCard } from '@/components/dashboard/net-worth-card';
import { Skeleton } from '@/components/ui/skeleton';
import { AISummary } from '@/components/dashboard/ai-summary';


export default function DashboardPage() {
  const { currentUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If auth state is not loading and there is no user,
    // redirect them to the login page.
    if (!loading && !currentUser) {
      router.push('/login');
    }
  }, [currentUser, loading, router]);

  // While loading or if there's no user (before redirect), show a skeleton loader.
  // This prevents a flash of unauthenticated content.
  if (loading || !currentUser) {
     return (
        <div className="p-4 space-y-4">
            <header className="p-4 -mx-4">
                <h1 className="text-heading-2">Dashboard</h1>
            </header>
            <div className="flex flex-col gap-4">
              <Skeleton className="h-[120px] w-full" />
              <div className="grid grid-cols-2 gap-4">
                  <Skeleton className="h-[100px] w-full" />
                  <Skeleton className="h-[100px] w-full" />
              </div>
            </div>
            <Skeleton className="h-[180px] w-full" />
            <Skeleton className="h-[250px] w-full" />
        </div>
    );
  }
  
  // If user is logged in, show the full dashboard
  return (
    <>
      <header className="p-4">
        <h1 className="text-heading-2">Dashboard</h1>
      </header>
      <div className="space-y-4 p-4">
        <StatsCards />
        <AISummary />
        <NetWorthCard />
        <RecentTransactions limit={6} />
        <BalanceChart />
        <BudgetSummary />
        <BillReminders />
      </div>
    </>
  );
}

    