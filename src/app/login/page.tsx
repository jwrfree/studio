
'use client';

import { useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, TrendingUp, Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, register, loading, error } = useAuth();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      // The redirect is handled by the root page/auth context automatically.
      // We don't need to push the router here.
      toast({ title: 'Login Berhasil', description: 'Selamat datang kembali!' });
    } catch (err: any) {
       toast({
        title: 'Login Gagal',
        description: err.message || 'Silakan periksa kembali email dan password Anda.',
        variant: 'destructive',
      });
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
     try {
      await register(email, password);
      // We don't need to redirect here. The AuthProvider and root page.tsx
      // will handle the state change and show the dashboard automatically.
      toast({ title: 'Pendaftaran Berhasil', description: 'Selamat datang di Verde! Anda akan diarahkan secara otomatis.' });
    } catch (err: any) {
      toast({
        title: 'Pendaftaran Gagal',
        description: err.message || 'Tidak dapat mendaftarkan akun. Coba lagi nanti.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-dvh bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
            <div className="flex justify-center items-center mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                    <TrendingUp className="h-8 w-8 text-primary" />
                </div>
            </div>
          <CardTitle className="text-heading-1">Selamat Datang di Verde</CardTitle>
          <CardDescription>Masuk atau buat akun untuk melanjutkan</CardDescription>
        </CardHeader>
        <form>
            <CardContent className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor="email">Alamat Email</Label>
                    <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" required />
                </div>
                <div className="space-y-1">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                        <Input 
                            id="password" 
                            type={showPassword ? 'text' : 'password'} 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            placeholder="••••••••" 
                            required 
                            className="pr-10"
                        />
                        <Button 
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute inset-y-0 right-0 h-full w-10 text-muted-foreground"
                            onClick={() => setShowPassword(prev => !prev)}
                        >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            <span className="sr-only">{showPassword ? 'Sembunyikan password' : 'Tampilkan password'}</span>
                        </Button>
                    </div>
                </div>
                 {error && <p className="text-sm text-destructive">{error}</p>}
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
                <Button onClick={handleLogin} className="w-full" disabled={loading}>
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Masuk'}
                </Button>
                 <Button onClick={handleRegister} variant="outline" className="w-full" disabled={loading}>
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Buat Akun Baru'}
                </Button>
            </CardFooter>
        </form>
      </Card>
    </div>
  );
}
