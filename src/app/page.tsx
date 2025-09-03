
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { BalanceChart } from '@/components/dashboard/balance-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { BudgetSummary } from '@/components/dashboard/budget-summary';
import { BillReminders } from '@/components/dashboard/bill-reminders';
import { AISummary } from '@/components/dashboard/ai-summary';
import { NetWorthCard } from '@/components/dashboard/net-worth-card';
import { Skeleton } from '@/components/ui/skeleton';


export default function DashboardPage() {
  const { currentUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If not loading and no user, redirect to login page
    if (!loading && !currentUser) {
      router.push('/login');
    }
  }, [currentUser, loading, router]);

  // While loading, show a skeleton loader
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
  
  // If user is logged in, show the dashboard
  return (
    <>
      <header className="p-4">
        <h1 className="text-heading-2">Dashboard</h1>
      </header>
      <div className="space-y-4 p-4">
        <StatsCards />
        <NetWorthCard />
        <RecentTransactions limit={6} />
        <AISummary />
        <BalanceChart />
        <BudgetSummary />
        <BillReminders />
      </div>
    </>
  );
}
