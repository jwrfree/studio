
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { TrendingUp, BarChart, PiggyBank, Landmark, TrendingDown } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const FeatureHighlight = ({ icon: Icon, label }: { icon: React.ElementType, label: string }) => (
    <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <Icon className="h-7 w-7 text-primary" />
        </div>
        <p className="text-body-sm font-medium">{label}</p>
    </div>
);


export default function WelcomePage() {
    const { currentUser, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && currentUser) {
            router.replace('/dashboard');
        }
    }, [currentUser, loading, router]);

    if (loading || currentUser) {
        return null; // Render nothing while loading or redirecting
    }


    return (
        <div className="flex flex-col h-dvh w-full items-center justify-between bg-background p-8 text-center">
            
            {/* Header Section */}
            <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                        <TrendingUp className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-2xl font-bold">Verde</span>
                </div>
                <p className="text-muted-foreground">Kelola keuangan dengan mudah.</p>
            </div>

            {/* Hero Section */}
            <div className="flex flex-col items-center gap-4 -mt-8">
                <div className="relative w-60 h-48">
                   <div className="w-full h-full bg-muted rounded-2xl flex items-center justify-center">
                        <BarChart className="h-16 w-16 text-muted-foreground/50" />
                   </div>
                </div>
                <h2 className="text-display max-w-xs">
                    Mulai Perjalanan Finansialmu
                </h2>
                <p className="text-body text-muted-foreground max-w-sm">
                    Aplikasi personal finance yang membantu Anda mencatat, menganggarkan, dan merencanakan masa depan.
                </p>
            </div>
            
            {/* Feature Highlights Section */}
            <div className="w-full max-w-sm grid grid-cols-4 gap-4">
                <FeatureHighlight icon={TrendingDown} label="Lacak Pengeluaran" />
                <FeatureHighlight icon={PiggyBank} label="Buat Budget" />
                <FeatureHighlight icon={BarChart} label="Analisis Keuangan" />
                <FeatureHighlight icon={Landmark} label="Hemat Lebih Banyak" />
            </div>

            {/* Footer Actions */}
            <div className="w-full max-w-sm space-y-3">
                <Button asChild size="lg" className="w-full">
                    <Link href="/login">Mulai Sekarang</Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="w-full">
                     <Link href="/login">Sudah punya akun? Masuk</Link>
                </Button>
            </div>
        </div>
    );
}
