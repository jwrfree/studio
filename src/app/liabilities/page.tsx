
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LiabilitiesPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-6">
       <header className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <div>
          <h1 className="text-heading-2">Liabilitas</h1>
          <p className="text-muted-foreground">Lacak utang dan cicilan Anda.</p>
        </div>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Segera Hadir</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Halaman ini sedang dalam pengembangan.</p>
        </CardContent>
      </Card>
    </div>
  );
}
