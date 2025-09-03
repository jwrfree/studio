'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LiabilitiesPage() {
  const router = useRouter();

  return (
    <>
       <header className="flex items-center gap-2 p-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-heading-2">Liabilitas</h1>
      </header>
      <div className="p-4 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Segera Hadir</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Halaman ini sedang dalam pengembangan.</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
