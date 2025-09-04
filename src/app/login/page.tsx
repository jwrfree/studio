'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, TrendingUp, Eye, EyeOff, Fingerprint } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { useRouter } from 'next/navigation';
import { useBiometricAuth } from '@/hooks/useBiometricAuth';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48" {...props}>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.99,34.551,44,29.861,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
    </svg>
);


export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, register, signInWithGoogle, loading: authLoading, error, currentUser } = useAuth();
  const { signInWithBiometrics, loading: bioLoading } = useBiometricAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isPasskeySupported, setIsPasskeySupported] = useState(false);
  
  const isLoading = authLoading || bioLoading;

  useEffect(() => {
    // Redirect if user is already logged in
    if (currentUser) {
      router.replace('/dashboard');
    }
  }, [currentUser, router]);


  useEffect(() => {
    // Check for WebAuthn support on the client
    if (typeof window !== 'undefined' && window.PublicKeyCredential && window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable) {
        window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(setIsPasskeySupported);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast({ title: 'Login berhasil', description: 'Mengarahkan Anda ke dashboard...' });
      router.push('/dashboard');
    } catch (err: any) {
       toast({
        title: 'Login Gagal',
        description: err.message || 'Periksa kembali email dan password Anda.',
        variant: 'destructive',
      });
    }
  };

  const handleRegister = async () => {
     try {
      await register(email, password);
      toast({ title: 'Pendaftaran berhasil', description: 'Selamat datang! Akun Anda sudah dibuat.' });
      router.push('/dashboard');
    } catch (err: any)
{
      toast({
        title: 'Pendaftaran Gagal',
        description: err.message || 'Tidak dapat mendaftarkan akun. Coba lagi.',
        variant: 'destructive',
      });
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      toast({ title: 'Login Google berhasil', description: 'Selamat datang kembali!' });
      router.push('/dashboard');
    } catch (err: any) {
       toast({
        title: 'Login Google Gagal',
        description: err.message || 'Tidak dapat masuk dengan Google. Coba lagi.',
        variant: 'destructive',
      });
    }
  };

  const handlePasskeySignIn = async () => {
    const success = await signInWithBiometrics();
    if (success) {
        router.push('/dashboard');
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
          <CardDescription>Masuk atau buat akun untuk mulai kelola keuangan.</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor="email">Alamat Email</Label>
                    <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" required disabled={isLoading} />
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
                             disabled={isLoading}
                        />
                        <Button 
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute inset-y-0 right-0 h-full w-10 text-muted-foreground"
                            onClick={() => setShowPassword(prev => !prev)}
                             disabled={isLoading}
                        >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            <span className="sr-only">{showPassword ? 'Sembunyikan password' : 'Tampilkan password'}</span>
                        </Button>
                    </div>
                </div>
                 {error && <p className="text-sm text-destructive">{error}</p>}
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
                <div className="w-full flex flex-col gap-2">
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Masuk'}
                    </Button>
                    <Button type="button" onClick={handleRegister} variant="secondary" className="w-full" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Buat Akun Baru'}
                    </Button>
                </div>

                <div className="relative w-full flex items-center">
                    <Separator className="flex-1" />
                    <span className="px-2 text-xs text-muted-foreground">ATAU</span>
                    <Separator className="flex-1" />
                </div>

                {/* {isPasskeySupported && (
                    <Button type="button" onClick={handlePasskeySignIn} variant="outline" className="w-full" disabled={isLoading}>
                        {isLoading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Fingerprint className="mr-2 h-4 w-4" />
                        )}
                        Masuk dengan Biometrik
                    </Button>
                )} */}
                
                 <Button type="button" onClick={handleGoogleSignIn} variant="outline" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                       <GoogleIcon className="mr-2 h-4 w-4" />
                    )}
                    Lanjutkan dengan Google
                </Button>
            </CardFooter>
        </form>
      </Card>
    </div>
  );
}
