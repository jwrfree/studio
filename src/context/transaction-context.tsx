
'use client';

import { createContext, useContext, useState, ReactNode, useMemo, useEffect } from 'react';
import type { Transaction } from '@/lib/types';
import { useAuth } from './auth-context';


// 1. Define the Context Shape
interface TransactionContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'> & { date: Date }) => Promise<void>;
  updateTransaction: (transaction: Transaction) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  loading: boolean;
}

// 2. Create the Context
const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

// 3. Create the Provider Component
export function TransactionProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  // Effect to fetch transactions from our API
  useEffect(() => {
    if (!currentUser) {
      setTransactions([]);
      setLoading(false);
      return;
    }

    const fetchTransactions = async () => {
        setLoading(true);
        try {
            // Replace with actual API call
            // const response = await fetch('/api/transactions');
            // const data = await response.json();
            // setTransactions(data);
        } catch (error) {
            console.error("Error fetching transactions: ", error);
        } finally {
            setLoading(false);
        }
    };

    fetchTransactions();
  }, [currentUser]);

  const addTransaction = async (transactionData: Omit<Transaction, 'id' | 'date'> & { date: Date }) => {
    if (!currentUser) throw new Error("User not authenticated");
    // Replace with actual API call
    console.log("Adding transaction (API call to be implemented):", transactionData);

  };

  const updateTransaction = async (updatedTransaction: Transaction) => {
    if (!currentUser) throw new Error("User not authenticated");
    // Replace with actual API call
    console.log("Updating transaction (API call to be implemented):", updatedTransaction);
  };

  const deleteTransaction = async (id: string) => {
    if (!currentUser) throw new Error("User not authenticated");
    // Replace with actual API call
    console.log("Deleting transaction (API call to be implemented):", id);
  };

  const value = useMemo(() => ({
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    loading,
  }), [transactions, loading, currentUser]);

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
