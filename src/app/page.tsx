'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';

// This page now acts as a temporary router.
// If the user is logged in, it will redirect to the dashboard.
// If the user is not logged in, it will redirect to the new welcome page.
export default function RootPage() {
  const { currentUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (currentUser) {
        router.replace('/dashboard');
      } else {
        router.replace('/welcome');
      }
    }
  }, [currentUser, loading, router]);

  // Render a blank screen or a minimal loader while redirecting
  return null;
}
