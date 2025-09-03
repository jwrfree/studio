
'use client';

import { createContext, useContext, useState, ReactNode, useMemo, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/auth-context';
import {
  collection,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import type { Transaction } from '@/lib/types';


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

  // Effect to fetch and listen to transactions from Firestore
  useEffect(() => {
    if (!currentUser) {
      setTransactions([]); // Clear transactions if user logs out
      setLoading(false);
      return;
    }

    setLoading(true);
    const transactionsCollectionRef = collection(db, 'users', currentUser.uid, 'transactions');
    const q = query(transactionsCollectionRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const transactionsData = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          // Convert Firestore Timestamp to JS Date object right away
          date: (data.date as Timestamp).toDate(),
        } as Transaction;
      });
      setTransactions(transactionsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching transactions: ", error);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [currentUser]);

  const addTransaction = async (transactionData: Omit<Transaction, 'id' | 'date'> & { date: Date }) => {
    if (!currentUser) throw new Error("User not authenticated");

    const transactionsCollectionRef = collection(db, 'users', currentUser.uid, 'transactions');
    await addDoc(transactionsCollectionRef, {
      ...transactionData,
      createdAt: serverTimestamp(),
    });
  };

  const updateTransaction = async (updatedTransaction: Transaction) => {
    if (!currentUser) throw new Error("User not authenticated");
    
    // Firestore's updateDoc can't handle our custom object with methods.
    // We need to convert it to a plain object.
    const transactionDocRef = doc(db, 'users', currentUser.uid, 'transactions', updatedTransaction.id);
    const { id, ...dataToUpdate } = updatedTransaction;
    const plainObjectToUpdate = {
        ...dataToUpdate,
        date: Timestamp.fromDate(dataToUpdate.date as Date) // Convert back to Timestamp for Firestore
    };
    
    await updateDoc(transactionDocRef, plainObjectToUpdate);
  };

  const deleteTransaction = async (id: string) => {
    if (!currentUser) throw new Error("User not authenticated");

    const transactionDocRef = doc(db, 'users', currentUser.uid, 'transactions', id);
    await deleteDoc(transactionDocRef);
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
