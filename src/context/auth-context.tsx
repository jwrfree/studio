
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useSession, signIn, signOut } from 'next-auth/react';
import type { User } from 'next-auth';

// 1. Define the Context Shape
interface AuthContextType {
  currentUser: (User & { id: string }) | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
}

// 2. Create the Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);


// 3. Create the Provider Component
export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const loading = status === 'loading';
  const currentUser = session?.user as (User & { id: string }) | null;

  const login = async () => {
    await signIn();
  };

  const signInWithGoogle = async () => {
    await signIn('google', { callbackUrl: '/dashboard' });
  };

  const logout = async () => {
    await signOut({ callbackUrl: '/welcome' });
  };


  const value = {
    currentUser,
    loading,
    // These are simplified for now as login form logic will be handled by NextAuth pages/components
    login,
    logout,
    signInWithGoogle,
    // Keep error and other functions for compatibility if needed, but they are no-ops now
    error: null,
    register: async () => console.warn("Register function not implemented with NextAuth"),
    signInWithCustomToken: async () => console.warn("signInWithCustomToken not implemented with NextAuth"),

  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 4. Create a custom hook for easy consumption
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
