
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  onAuthStateChanged, 
  User, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  AuthError,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithCustomToken as firebaseSignInWithCustomToken
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

// 1. Define the Context Shape
interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithCustomToken: (token: string) => Promise<void>;
  logout: () => Promise<void>;
}

// 2. Create the Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);


// Helper to get a user-friendly error message
const getFriendlyErrorMessage = (error: AuthError): string => {
    switch (error.code) {
        case 'auth/invalid-email':
            return 'Format email tidak valid.';
        case 'auth/user-not-found':
            return 'Pengguna dengan email ini tidak ditemukan.';
        case 'auth/wrong-password':
            return 'Password salah. Silakan coba lagi.';
        case 'auth/email-already-in-use':
            return 'Alamat email ini sudah terdaftar.';
        case 'auth/weak-password':
            return 'Password terlalu lemah. Gunakan minimal 6 karakter.';
        case 'auth/popup-closed-by-user':
            return 'Jendela login ditutup sebelum selesai. Silakan coba lagi.';
        case 'auth/cancelled-popup-request':
            return 'Permintaan login dibatalkan.';
        case 'auth/invalid-custom-token':
            return 'Token otentikasi tidak valid atau kedaluwarsa.';
        default:
            return 'Terjadi kesalahan otentikasi. Silakan coba lagi.';
    }
};

const googleProvider = new GoogleAuthProvider();

// 3. Create the Provider Component
export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);
  
  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setError(getFriendlyErrorMessage(err as AuthError));
      throw err; // Re-throw to be caught in the component
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setError(getFriendlyErrorMessage(err as AuthError));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
       setError(getFriendlyErrorMessage(err as AuthError));
       throw err;
    } finally {
      setLoading(false);
    }
  };

  const signInWithCustomToken = async (token: string) => {
    setLoading(true);
    setError(null);
    try {
        await firebaseSignInWithCustomToken(auth, token);
    } catch (err) {
        setError(getFriendlyErrorMessage(err as AuthError));
        throw err;
    } finally {
        setLoading(false);
    }
  };


  const logout = async () => {
    setLoading(true);
    setError(null);
    try {
      await signOut(auth);
    } catch (err) {
       setError(getFriendlyErrorMessage(err as AuthError));
       throw err;
    } finally {
      setLoading(false);
    }
  };


  const value = {
    currentUser,
    loading,
    error,
    login,
    register,
    signInWithGoogle,
    signInWithCustomToken,
    logout,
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
