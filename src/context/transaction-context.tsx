
'use client';

import { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import type { Transaction } from '@/lib/types';
import { getInitialData } from '@/lib/data';

// 1. Define the Context Shape
interface TransactionContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
}

// 2. Create the Context
const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

// 3. Create the Provider Component
export function TransactionProvider({ children }: { children: ReactNode }) {
  // Initialize state from the demo data function
  const [transactions, setTransactions] = useState<Transaction[]>(() => getInitialData().transactions);

  const addTransaction = (transactionData: Omit<Transaction, 'id'>) => {
    const newTransaction = {
      id: new Date().toISOString(),
      ...transactionData,
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = (updatedTransaction: Transaction) => {
    setTransactions(prev => prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // useMemo ensures the context value object is stable
  const value = useMemo(() => ({
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  }), [transactions]);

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
