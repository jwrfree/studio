
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LiabilitiesPage() {
  const router = useRouter();

  return (
    <div className="flex h-full flex-col">
       <header className="flex items-center gap-4 p-6 pb-0">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-heading-2">Liabilitas</h1>
      </header>
      <div className="flex-1 overflow-y-auto p-6">
        <Card>
          <CardHeader>
            <CardTitle>Segera Hadir</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Halaman ini sedang dalam pengembangan.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
