import { RecentTransactions } from '@/components/dashboard/recent-transactions';

export default function TransactionsPage() {
  return (
    <div className="flex flex-col gap-6">
       <h1 className="text-2xl font-semibold">All Transactions</h1>
      <RecentTransactions />
    </div>
  );
}
