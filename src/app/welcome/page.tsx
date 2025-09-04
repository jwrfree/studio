
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { TrendingUp } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function WelcomePage() {
    const { currentUser, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // If user is already logged in, redirect to dashboard
        if (!loading && currentUser) {
            router.replace('/dashboard');
        }
    }, [currentUser, loading, router]);


    // Don't render anything if loading or if user is found (to prevent flicker)
    if (loading || currentUser) {
        return null;
    }


    return (
        <div className="relative flex flex-col h-dvh w-full items-center justify-between bg-background p-8 text-center">
             {/* Header */}
            <div className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-primary" />
                <h1 className="text-heading-2 font-bold">Verde</h1>
            </div>

            {/* Main Content */}
            <div className="flex flex-col items-center gap-4 -mt-16">
                <div className="relative w-64 h-64">
                   <Image 
                    src="https://picsum.photos/400/400" 
                    alt="Financial illustration" 
                    width={400}
                    height={400}
                    data-ai-hint="abstract finance illustration"
                    className="rounded-full object-cover"
                    priority
                    />
                </div>
                <h2 className="text-display max-w-sm">
                    Kelola Keuangan, Wujudkan Impian
                </h2>
                <p className="text-body text-muted-foreground max-w-sm">
                    Aplikasi personal finance yang membantu Anda mencatat, menganggarkan, dan merencanakan masa depan keuangan dengan mudah.
                </p>
            </div>

            {/* Footer Actions */}
            <div className="w-full max-w-sm space-y-3">
                <Button asChild size="lg" className="w-full">
                    <Link href="/login">Buat Akun Baru</Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="w-full">
                     <Link href="/login">Sudah Punya Akun? Masuk</Link>
                </Button>
            </div>
        </div>
    );
}
