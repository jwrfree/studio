
'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerFooter,
  DrawerClose,
} from '@/components/ui/drawer';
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
import { Plus, Pencil, Trash2, ArrowLeft, MoreVertical, Landmark, CreditCard, Wallet as WalletIcon, TrendingUp, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { cn, formatCurrency, parseCurrency } from '@/lib/utils';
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
import { useTransactions } from '@/context/transaction-context';

const walletIcons: { [key in WalletType]: React.ElementType } = {
  bank: Landmark,
  'credit-card': CreditCard,
  cash: WalletIcon,
  investment: TrendingUp,
};

const walletStyles: { [key in WalletType]: { bg: string, text: string, iconBg: string } } = {
  bank: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-800 dark:text-blue-200', iconBg: 'bg-blue-200/80 dark:bg-blue-900/60' },
  'credit-card': { bg: 'bg-slate-100 dark:bg-slate-800/50', text: 'text-slate-800 dark:text-slate-200', iconBg: 'bg-slate-200/80 dark:bg-slate-800/80' },
  cash: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-800 dark:text-green-200', iconBg: 'bg-green-200/80 dark:bg-green-900/60' },
  investment: { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-800 dark:text-purple-200', iconBg: 'bg-purple-200/80 dark-bg-purple-900/60' },
};


export default function WalletsPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [walletList, setWalletList] = useState<Wallet[]>(initialWallets);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentWallet, setCurrentWallet] = useState<Wallet | null>(null);
  
  const [walletName, setWalletName] = useState('');
  const [walletBalance, setWalletBalance] = useState<number>(0);
  const [formattedBalance, setFormattedBalance] = useState('');
  const [walletType, setWalletType] = useState<WalletType>('bank');

  const { transactions } = useTransactions();
  
  useEffect(() => {
    if (currentWallet) {
        setWalletName(currentWallet.name);
        setWalletBalance(currentWallet.initialBalance);
        setFormattedBalance(formatCurrency(currentWallet.initialBalance));
        setWalletType(currentWallet.type);
    } else {
        setWalletName('');
        setWalletBalance(0);
        setFormattedBalance('');
        setWalletType('bank');
    }
  }, [currentWallet, isDrawerOpen]);

  const handleBalanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const numericValue = parseCurrency(rawValue);
    setWalletBalance(numericValue);
    setFormattedBalance(formatCurrency(rawValue));
  };


  const calculatedWallets = useMemo(() => {
    return walletList.map(wallet => {
      const balance = wallet.initialBalance +
        transactions
          .filter(t => t.wallet === wallet.name && t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0) -
        transactions
          .filter(t => t.wallet === wallet.name && t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);
      return { ...wallet, balance };
    });
  }, [walletList, transactions]);

  const totalBalance = useMemo(() => calculatedWallets.reduce((sum, wallet) => sum + wallet.balance, 0), [calculatedWallets]);

  const handleSaveWallet = () => {
    if (!walletName) {
      toast({
        title: 'Error',
        description: 'Nama dompet harus diisi.',
        variant: 'destructive',
      });
      return;
    }

    let newWallets;
    if (currentWallet) {
        newWallets = initialWallets.map((w) => (w.id === currentWallet.id ? { ...currentWallet, name: walletName, type: walletType, initialBalance: Number(walletBalance) } : w));
    } else {
        const newWallet = { id: new Date().toISOString(), name: walletName, type: walletType, initialBalance: Number(walletBalance) };
        newWallets = [newWallet, ...initialWallets];
    }
    
    initialWallets.splice(0, initialWallets.length, ...newWallets);
    setWalletList(newWallets);

    toast({ title: 'Sukses', description: `Dompet berhasil ${currentWallet ? 'diperbarui' : 'ditambahkan'}.` });
    
    setIsDrawerOpen(false);
  };

  const handleDeleteWallet = (walletId: string) => {
    const newWallets = initialWallets.filter((w) => w.id !== walletId);
    initialWallets.splice(0, initialWallets.length, ...newWallets);
    setWalletList(newWallets);
    toast({ title: 'Sukses', description: 'Dompet berhasil dihapus.' });
  };

  const openDrawer = (wallet: Wallet | null) => {
    setCurrentWallet(wallet);
    setIsDrawerOpen(true);
  };

  return (
    <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
      <header className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <h1 className="text-heading-2">Dompet</h1>
        </div>
        <DrawerTrigger asChild>
          <Button size="icon" onClick={() => openDrawer(null)}>
            <Plus />
          </Button>
        </DrawerTrigger>
      </header>
      <div className="space-y-4 p-4">
        <Card>
            <CardHeader>
                <CardTitle className="text-body-sm font-medium text-muted-foreground">Total Saldo</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold">Rp{totalBalance.toLocaleString('id-ID')}</p>
            </CardContent>
        </Card>

        {calculatedWallets.map((wallet) => {
          const Icon = walletIcons[wallet.type];
          const styles = walletStyles[wallet.type];

          return (
            <Card key={wallet.id} className={cn("overflow-hidden", styles.bg)}>
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", styles.iconBg)}>
                     <Icon className={cn("h-5 w-5", styles.text)} />
                  </div>
                  <div>
                    <p className={cn("text-heading-3", styles.text)}>{wallet.name}</p>
                    <p className={cn("text-2xl font-bold tracking-tight", styles.text)}>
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
                        <DrawerTrigger asChild>
                         <DropdownMenuItem onClick={() => openDrawer(wallet)}>
                            <Pencil className="mr-2 h-4 w-4"/>
                            <span>Ubah</span>
                         </DropdownMenuItem>
                        </DrawerTrigger>
                         <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4"/>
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

      <DrawerContent className="max-w-lg mx-auto">
        <DrawerHeader className="text-left">
          <DrawerTitle>{currentWallet ? 'Ubah Dompet' : 'Tambah Dompet Baru'}</DrawerTitle>
           <DrawerClose asChild>
            <Button variant="ghost" size="icon" className="absolute right-4 top-3">
              <X className="h-4 w-4" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <div className="space-y-4 px-4">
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
            <Label htmlFor="wallet-balance">Saldo Awal</Label>
            <Input
              id="wallet-balance"
              type="text"
              pattern="[0-9]*"
              value={formattedBalance}
              onChange={handleBalanceChange}
              placeholder="Rp 0"
            />
          </div>
        </div>
        <DrawerFooter>
          <Button onClick={handleSaveWallet} size="lg">Simpan</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
