
'use client';

import { createContext, useContext, ReactNode, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Transaction } from '@/lib/types';
import { useAuth } from './auth-context';

// Type for the data our API returns
type FetchedTransaction = Omit<Transaction, 'date'> & { date: string };


// --- API Fetching Functions ---

const fetchTransactions = async (): Promise<Transaction[]> => {
  const response = await fetch('/api/transactions');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  const data: FetchedTransaction[] = await response.json();
  // Convert date strings back to Date objects
  return data.map(t => ({ ...t, date: new Date(t.date) }));
};

const addTransactionAPI = async (transaction: Omit<Transaction, 'id' | 'date'> & { date: Date }): Promise<Transaction> => {
    const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            ...transaction,
            date: transaction.date.toISOString(), // Send date as ISO string
        }),
    });
    if (!response.ok) {
        throw new Error('Failed to add transaction');
    }
    const data: FetchedTransaction = await response.json();
    return { ...data, date: new Date(data.date) };
};

const updateTransactionAPI = async (transaction: Transaction): Promise<Transaction> => {
    const response = await fetch('/api/transactions', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            ...transaction,
            date: transaction.date.toISOString(),
        }),
    });
     if (!response.ok) {
        throw new Error('Failed to update transaction');
    }
    const data: FetchedTransaction = await response.json();
    return { ...data, date: new Date(data.date) };
};

const deleteTransactionAPI = async (id: string): Promise<{ message: string }> => {
    const response = await fetch(`/api/transactions?id=${id}`, {
        method: 'DELETE',
    });
     if (!response.ok) {
        throw new Error('Failed to delete transaction');
    }
    return response.json();
};


// 1. Define the Context Shape
interface TransactionContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'> & { date: Date }) => Promise<void>;
  updateTransaction: (transaction: Transaction) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  loading: boolean;
  error: Error | null;
}

// 2. Create the Context
const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

// 3. Create the Provider Component
export function TransactionProvider({ children }: { children: ReactNode }) {
  const { currentUser } = useAuth();
  const queryClient = useQueryClient();

  const { data: transactions = [], isLoading, error } = useQuery<Transaction[], Error>({
      queryKey: ['transactions', currentUser?.id],
      queryFn: fetchTransactions,
      enabled: !!currentUser, // Only fetch if user is logged in
  });

  const addMutation = useMutation({
      mutationFn: addTransactionAPI,
      onSuccess: () => {
          // Invalidate and refetch
          queryClient.invalidateQueries({ queryKey: ['transactions'] });
      },
  });

  const updateMutation = useMutation({
      mutationFn: updateTransactionAPI,
      onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['transactions'] });
      }
  });
  
  const deleteMutation = useMutation({
      mutationFn: deleteTransactionAPI,
       onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['transactions'] });
      }
  });


  const value = useMemo(() => ({
    transactions,
    addTransaction: (data) => addMutation.mutateAsync(data),
    updateTransaction: (data) => updateMutation.mutateAsync(data),
    deleteTransaction: (id) => deleteMutation.mutateAsync(id).then(() => {}),
    loading: isLoading,
    error: error,
  }), [transactions, isLoading, error, addMutation, updateMutation, deleteMutation]);

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
}

// 4. Create a custom hook for easy consumption
export function useTransactions() {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
}
