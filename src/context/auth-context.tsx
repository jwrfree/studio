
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
  signInWithPopup
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';

// 1. Define the Context Shape
interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

// 2. Create the Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);


// Helper to get a user-friendly error message
const getFriendlyErrorMessage = (error: AuthError): string => {
    switch (error.code) {
        case 'auth/invalid-email':
            return 'Alamat email tidak valid.';
        case 'auth/user-not-found':
            return 'Pengguna dengan email ini tidak ditemukan.';
        case 'auth/wrong-password':
            return 'Password salah. Silakan coba lagi.';
        case 'auth/email-already-in-use':
            return 'Alamat email ini sudah terdaftar.';
        case 'auth/weak-password':
            return 'Password terlalu lemah. Gunakan minimal 6 karakter.';
        case 'auth/popup-closed-by-user':
            return 'Jendela login ditutup sebelum otentikasi selesai.';
        case 'auth/cancelled-popup-request':
            return 'Beberapa jendela login dibuka. Harap selesaikan di jendela yang sudah ada.';
        default:
            return 'Terjadi kesalahan. Silakan coba lagi.';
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


  // Show a full-page loader while we initially check for user authentication
  if (loading && !currentUser) {
    return (
        <div className="flex h-dvh w-screen items-center justify-center">
            <div className="p-4 space-y-4 max-w-lg w-full">
                <header className="p-4 -mx-4">
                    <h1 className="text-heading-2">Memuat...</h1>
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
        </div>
    );
  }

  const value = {
    currentUser,
    loading,
    error,
    login,
    register,
    signInWithGoogle,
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
