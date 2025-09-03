
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Moon, Sun, ArrowLeft, Upload, Download, Trash2, TestTube2, ChevronRight, LogOut, Fingerprint } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { data, getInitialData } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/context/auth-context';
import { registerPasskey } from '@/ai/flows/passkey-flow';

export default function SettingsPage() {
    const { theme, setTheme } = useTheme();
    const router = useRouter();
    const { toast } = useToast();
    const { logout, currentUser } = useAuth();
    const [mounted, setMounted] = useState(false);
    const [isPasskeySupported, setIsPasskeySupported] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Check for WebAuthn support
        if (window && window.PublicKeyCredential) {
            setIsPasskeySupported(true);
        }
    }, []);

    const handleRegisterPasskey = async () => {
        if (!currentUser) {
            toast({ title: 'Error', description: 'You must be logged in to register a passkey.', variant: 'destructive' });
            return;
        }

        try {
            await registerPasskey({ uid: currentUser.uid, email: currentUser.email! });
            toast({ title: 'Biometrik Terdaftar', description: 'Anda sekarang dapat login menggunakan sidik jari atau wajah.' });
        } catch (error: any) {
            console.error('Passkey registration failed:', error);
            toast({ title: 'Pendaftaran Gagal', description: error.message || 'Tidak dapat mendaftarkan biometrik.', variant: 'destructive' });
        }
    };


    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    const handleLoadDemoData = () => {
        const demoData = getInitialData();
        data.transactions = demoData.transactions;
        data.budgets = demoData.budgets;
        data.wallets = demoData.wallets;
        data.bills = demoData.bills;
        data.assets = demoData.assets;
        data.liabilities = demoData.liabilities;
        data.goals = demoData.goals;
        toast({ title: 'Data Demo Dimuat', description: 'Data contoh telah dimuat ulang. Segarkan halaman jika perlu.' });
        // Instead of router.refresh(), we might need a more robust state update in a real app
        window.location.reload(); 
    };

    const handleDeleteAllData = () => {
        data.transactions = [];
        data.budgets = [];
        data.wallets = [];
        data.bills = [];
        data.assets = [];
        data.liabilities = [];
        data.goals = [];
        toast({ title: 'Semua Data Dihapus', description: 'Semua data Anda telah berhasil dihapus dari perangkat ini.' });
        // Instead of router.refresh(), we might need a more robust state update in a real app
        window.location.reload();
    };
    
    const handleExportData = () => {
        try {
            const jsonString = JSON.stringify(data, null, 2);
            navigator.clipboard.writeText(jsonString);
            toast({ title: 'Data Disalin ke Clipboard', description: 'Data Anda dalam format JSON telah berhasil disalin.' });
        } catch (error) {
            console.error('Failed to export data:', error);
            toast({ title: 'Gagal Mengekspor', description: 'Tidak dapat menyalin data ke clipboard.', variant: 'destructive' });
        }
    };

    const handleComingSoon = () => {
        toast({ title: 'Fitur Segera Hadir', description: 'Nantikan pembaruan selanjutnya!' });
    };

    if (!mounted) {
        return (
          <>
            <header className="flex items-center gap-2 p-4">
              <Button variant="ghost" size="icon" disabled>
                  <ArrowLeft />
              </Button>
              <h1 className="text-heading-2">Pengaturan</h1>
            </header>
            <div className="p-4 space-y-4">
              <Card>
                  <CardHeader>
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-4 w-48" />
                  </CardHeader>
                  <CardContent>
                      <Skeleton className="h-10 w-full" />
                  </CardContent>
              </Card>
               <Card>
                  <CardHeader>
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-4 w-56" />
                  </CardHeader>
                  <CardContent className="space-y-2">
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                  </CardContent>
              </Card>
            </div>
          </>
        );
    }
  
  return (
    <>
       <header className="flex items-center gap-2 p-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
        </Button>
        <h1 className="text-heading-2">Pengaturan</h1>
      </header>
      <div className="p-4 space-y-4">
         {currentUser && (
            <Card>
                <CardHeader>
                    <CardTitle>Akun</CardTitle>
                    <CardDescription>Anda masuk sebagai {currentUser.email}</CardDescription>
                </CardHeader>
                <CardContent>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline" className="w-full">
                                <LogOut className="mr-2 h-4 w-4" />
                                Keluar
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Anda yakin ingin keluar?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Anda harus masuk kembali untuk mengakses data keuangan Anda lagi.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Batal</AlertDialogCancel>
                            <AlertDialogAction onClick={handleLogout}>
                                Ya, Keluar
                            </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </CardContent>
            </Card>
         )}
        <Card>
          <CardHeader>
            <CardTitle>Tampilan</CardTitle>
            <CardDescription>Sesuaikan tampilan aplikasi dengan preferensi Anda.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-2 -m-2 rounded-lg transition-colors hover:bg-muted/50">
              <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      {theme === 'dark' ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-primary" />}
                  </div>
                  <Label htmlFor="dark-mode" className="text-heading-3">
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

        {isPasskeySupported && currentUser && (
            <Card>
                <CardHeader>
                    <CardTitle>Keamanan</CardTitle>
                    <CardDescription>Aktifkan login tanpa kata sandi menggunakan biometrik perangkat Anda.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleRegisterPasskey} className="w-full">
                        <Fingerprint className="mr-2 h-4 w-4" />
                        Aktifkan Login Biometrik
                    </Button>
                </CardContent>
            </Card>
        )}

        <Card>
            <CardHeader>
                <CardTitle>Manajemen Data</CardTitle>
                <CardDescription>Impor, ekspor, atau atur ulang data aplikasi Anda.</CardDescription>
            </CardHeader>
            <CardContent className="p-1">
                <div className="space-y-1">
                    <Button variant="ghost" className="w-full justify-start p-3 h-auto gap-4" onClick={handleComingSoon}>
                         <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Upload className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-heading-3">Impor Data</span>
                        <ChevronRight className="h-5 w-5 text-muted-foreground ml-auto" />
                    </Button>
                    <Button variant="ghost" className="w-full justify-start p-3 h-auto gap-4" onClick={handleExportData}>
                         <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Download className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-heading-3">Ekspor Data</span>
                        <ChevronRight className="h-5 w-5 text-muted-foreground ml-auto" />
                    </Button>
                     <Button variant="ghost" className="w-full justify-start p-3 h-auto gap-4" onClick={handleLoadDemoData}>
                         <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <TestTube2 className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-heading-3">Muat Ulang Data Demo</span>
                        <ChevronRight className="h-5 w-5 text-muted-foreground ml-auto" />
                    </Button>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" className="w-full justify-start p-3 h-auto gap-4 text-destructive hover:text-destructive hover:bg-destructive/10">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                                    <Trash2 className="h-5 w-5 text-destructive" />
                                </div>
                                <span className="text-heading-3">Hapus Semua Data</span>
                                <ChevronRight className="h-5 w-5 text-muted-foreground ml-auto" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Anda yakin ingin menghapus semua data?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Tindakan ini tidak dapat diurungkan. Semua data transaksi, anggaran, dompet, dan tujuan Anda akan dihapus secara permanen.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Batal</AlertDialogCancel>
                            <AlertDialogAction onClick={handleDeleteAllData}>
                                Ya, Hapus Semua
                            </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
