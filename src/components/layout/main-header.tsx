
'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { ArrowLeft, Filter, Plus } from 'lucide-react';
import { TransactionFilterDrawer } from '../transactions/transaction-filter-drawer';
import type { DateRange } from "react-day-picker";

const pageTitles: { [key: string]: string } = {
    '/': 'Dashboard',
    '/transactions': 'Riwayat Transaksi',
    '/budgets': 'Anggaran Anda',
    '/reports': 'Laporan',
    '/more': 'Lainnya',
    '/assets': 'Aset Anda',
    '/liabilities': 'Liabilitas Anda',
    '/goals': 'Tujuan Finansial',
    '/settings': 'Pengaturan',
    '/wallets': 'Dompet Anda'
};

export function MainHeader() {
    const pathname = usePathname();
    const router = useRouter();
    
    // State for transaction filters
    const [typeFilter, setTypeFilter] = useState<string>('all');
    const [categoryFilter, setCategoryFilter] = useState<string>('all');
    const [dateFilter, setDateFilter] = useState<DateRange | undefined>(undefined);

    const { title, hasBackButton, ActionButton } = useMemo(() => {
        const pathSegments = pathname.split('/').filter(Boolean);
        const mainPath = `/${pathSegments[0] || ''}`;

        const title = pageTitles[pathname] || pageTitles[mainPath] || 'Verde';
        const hasBackButton = pathSegments.length > 1;

        let ActionButton = null;
        if (pathname === '/transactions') {
            ActionButton = (
                <TransactionFilterDrawer
                    onTypeChange={setTypeFilter}
                    onCategoryChange={setCategoryFilter}
                    onDateChange={setDateFilter}
                    onReset={() => {
                        setTypeFilter('all');
                        setCategoryFilter('all');
                        setDateFilter(undefined);
                    }}
                    >
                    <Button variant="outline" size="sm">
                        <Filter className="mr-2 h-4 w-4" />
                        Filter
                    </Button>
                </TransactionFilterDrawer>
            );
        } else if (['/budgets', '/goals', '/assets', '/liabilities', '/wallets'].includes(pathname)) {
            // This is a placeholder button. The actual event listener will be attached in the page component.
            ActionButton = (
                <Button id="header-action-button" size="icon">
                    <Plus />
                </Button>
            );
        }

        return { title, hasBackButton, ActionButton };
    }, [pathname]);


    return (
        <header id="main-header" className="fixed top-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-sm border-b">
             <div className="mx-auto flex h-16 max-w-lg items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    {hasBackButton ? (
                        <Button variant="ghost" size="icon" className="-ml-2" onClick={() => router.back()}>
                            <ArrowLeft />
                        </Button>
                    ) : <div className="w-10 h-10"></div>}
                     <h1 className="text-heading-2">{title}</h1>
                </div>
                <div className="flex items-center">
                    {ActionButton}
                </div>
             </div>
        </header>
    );
}
