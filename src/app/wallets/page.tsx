'use client';

import { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { wallets as initialWallets, Wallet, WalletType } from '@/lib/data';
import { Plus, Pencil, Trash2, ArrowLeft, MoreVertical, Landmark, CreditCard, Wallet as WalletIcon, TrendingUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const walletIcons: { [key in WalletType]: React.ElementType } = {
  bank: Landmark,
  'credit-card': CreditCard,
  cash: WalletIcon,
  investment: TrendingUp,
};

const walletStyles: { [key in WalletType]: { bg: string, text: string, iconBg: string } } = {
  bank: { bg: 'bg-blue-100/50 dark:bg-blue-900/30', text: 'text-blue-800 dark:text-blue-200', iconBg: 'bg-blue-200/80 dark:bg-blue-900/60' },
  'credit-card': { bg: 'bg-slate-100 dark:bg-slate-800/50', text: 'text-slate-800 dark:text-slate-200', iconBg: 'bg-slate-200/80 dark:bg-slate-800/80' },
  cash: { bg: 'bg-green-100/50 dark:bg-green-900/30', text: 'text-green-800 dark:text-green-200', iconBg: 'bg-green-200/80 dark:bg-green-900/60' },
  investment: { bg: 'bg-purple-100/50 dark:bg-purple-900/30', text: 'text-purple-800 dark:text-purple-200', iconBg: 'bg-purple-200/80 dark:bg-purple-900/60' },
};


export default function WalletsPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [walletList, setWalletList] = useState<Wallet[]>(initialWallets);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentWallet, setCurrentWallet] = useState<Wallet | null>(null);
  
  const [walletName, setWalletName] = useState('');
  const [walletBalance, setWalletBalance] = useState<number | string>('');
  const [walletType, setWalletType] = useState<WalletType>('bank');

  const totalBalance = useMemo(() => walletList.reduce((sum, wallet) => sum + wallet.balance, 0), [walletList]);

  const handleSaveWallet = () => {
    if (!walletName || walletBalance === '') {
      toast({
        title: 'Error',
        description: 'Nama, tipe, dan saldo dompet harus diisi.',
        variant: 'destructive',
      });
      return;
    }

    if (currentWallet) {
      // Edit
      const updatedWallet: Wallet = { ...currentWallet, name: walletName, type: walletType, balance: Number(walletBalance) };
      const newWallets = walletList.map((w) => (w.id === currentWallet.id ? updatedWallet : w));
      setWalletList(newWallets);
      initialWallets.splice(0, initialWallets.length, ...newWallets);
      toast({ title: 'Sukses', description: 'Dompet berhasil diperbarui.' });
    } else {
      // Add
      const newWallet: Wallet = { id: new Date().toISOString(), name: walletName, type: walletType, balance: Number(walletBalance) };
      const newWallets = [newWallet, ...walletList];
      setWalletList(newWallets);
      initialWallets.splice(0, initialWallets.length, ...newWallets);
      toast({ title: 'Sukses', description: 'Dompet baru berhasil ditambahkan.' });
    }
    
    setIsDialogOpen(false);
  };

  const handleDeleteWallet = (walletId: string) => {
    const newWallets = walletList.filter((w) => w.id !== walletId);
    setWalletList(newWallets);
    initialWallets.splice(0, initialWallets.length, ...newWallets);
    toast({ title: 'Sukses', description: 'Dompet berhasil dihapus.' });
  };

  const openDialog = (wallet: Wallet | null) => {
    setCurrentWallet(wallet);
    if (wallet) {
      setWalletName(wallet.name);
      setWalletBalance(wallet.balance);
      setWalletType(wallet.type);
    } else {
      setWalletName('');
      setWalletBalance('');
      setWalletType('bank');
    }
    setIsDialogOpen(true);
  };

  return (
    <>
      <header className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <h1 className="text-heading-2">Dompet</h1>
        </div>
        <Button size="icon" onClick={() => openDialog(null)}>
          <Plus />
        </Button>
      </header>
      <div className="space-y-4 p-4">
        <Card>
            <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Saldo</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold">Rp{totalBalance.toLocaleString('id-ID')}</p>
            </CardContent>
        </Card>

        {walletList.map((wallet) => {
          const Icon = walletIcons[wallet.type];
          const styles = walletStyles[wallet.type];

          return (
            <Card key={wallet.id} className={cn("overflow-hidden border-2", styles.bg)}>
              <CardContent className="flex items-start justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", styles.iconBg)}>
                     <Icon className={cn("h-5 w-5", styles.text)} />
                  </div>
                  <div className={styles.text}>
                    <p className="font-semibold">{wallet.name}</p>
                    <p className="text-2xl font-bold tracking-tight">
                      Rp{wallet.balance.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className={cn("-mr-2 h-8 w-8", styles.text, "hover:bg-black/10 dark:hover:bg-white/10")}>
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                         <DropdownMenuItem onClick={() => openDialog(wallet)}>
                            <Pencil className="mr-2"/>
                            <span>Ubah</span>
                         </DropdownMenuItem>
                         <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                    <Trash2 className="mr-2"/>
                                    <span>Hapus</span>
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Anda yakin?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Tindakan ini akan menghapus dompet secara permanen.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Batal</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteWallet(wallet.id)}>
                                    Hapus
                                </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </DropdownMenuContent>
                </DropdownMenu>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{currentWallet ? 'Ubah Dompet' : 'Tambah Dompet Baru'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="wallet-name">Nama Dompet</Label>
              <Input
                id="wallet-name"
                value={walletName}
                onChange={(e) => setWalletName(e.target.value)}
                placeholder="cth. Rekening Bank"
              />
            </div>
             <div className="space-y-2">
                <Label htmlFor="wallet-type">Tipe Dompet</Label>
                <Select value={walletType} onValueChange={(value) => setWalletType(value as WalletType)}>
                    <SelectTrigger id="wallet-type">
                        <SelectValue placeholder="Pilih tipe dompet" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.keys(walletIcons).map((key) => {
                            const Icon = walletIcons[key as WalletType];
                            const name = key.charAt(0).toUpperCase() + key.slice(1).replace('-', ' ');
                            return (
                                <SelectItem key={key} value={key}>
                                    <div className="flex items-center gap-2">
                                        <Icon className="h-4 w-4 text-muted-foreground" />
                                        <span>{name}</span>
                                    </div>
                                </SelectItem>
                            )
                        })}
                    </SelectContent>
                </Select>
             </div>
            <div className="space-y-2">
              <Label htmlFor="wallet-balance">Saldo</Label>
              <Input
                id="wallet-balance"
                type="number"
                value={walletBalance}
                onChange={(e) => setWalletBalance(e.target.value)}
                 placeholder="Rp 0"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSaveWallet}>Simpan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
