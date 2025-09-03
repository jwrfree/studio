
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Moon, Sun, ArrowLeft } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
    const { theme, setTheme } = useTheme();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="flex flex-col gap-6">
                 <header className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" disabled>
                        <ArrowLeft />
                    </Button>
                    <div>
                        <h1 className="text-heading-2">Pengaturan</h1>
                        <p className="text-muted-foreground">Sesuaikan preferensi aplikasi Anda.</p>
                    </div>
                </header>
                <Card>
                    <CardContent className="pt-6">
                        <div className="h-10 w-full animate-pulse rounded-md bg-muted"></div>
                    </CardContent>
                </Card>
            </div>
        );
    }
  
  return (
    <div className="flex flex-col gap-6">
       <header className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
        </Button>
        <div>
            <h1 className="text-heading-2">Pengaturan</h1>
            <p className="text-muted-foreground">Sesuaikan preferensi aplikasi Anda.</p>
        </div>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Tampilan</CardTitle>
          <CardDescription>Pilih tema terang atau gelap untuk antarmuka.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-2 -m-2 rounded-lg transition-colors hover:bg-muted/50">
            <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    {theme === 'dark' ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-primary" />}
                </div>
                <Label htmlFor="dark-mode" className="font-medium text-base">
                Mode Gelap
                </Label>
            </div>
            <Switch
              id="dark-mode"
              checked={theme === 'dark'}
              onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
