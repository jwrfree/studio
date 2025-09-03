
'use client';

import { useState } from 'react';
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
  DialogClose,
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
import { wallets as initialWallets, Wallet } from '@/lib/data';
import { Plus, Pencil, Trash2, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function WalletsPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [walletList, setWalletList] = useState<Wallet[]>(initialWallets);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [currentWallet, setCurrentWallet] = useState<Wallet | null>(null);
  const [walletName, setWalletName] = useState('');
  const [walletBalance, setWalletBalance] = useState<number | string>('');

  const handleAddWallet = () => {
    if (!walletName || walletBalance === '') {
      toast({
        title: 'Error',
        description: 'Nama dan saldo dompet harus diisi.',
        variant: 'destructive',
      });
      return;
    }
    const newWallet: Wallet = {
      id: new Date().toISOString(),
      name: walletName,
      balance: Number(walletBalance),
    };
    const newWallets = [newWallet, ...walletList];
    setWalletList(newWallets);
    initialWallets.splice(0, initialWallets.length, ...newWallets);

    toast({
      title: 'Sukses',
      description: 'Dompet baru berhasil ditambahkan.',
    });
    setIsAddDialogOpen(false);
  };

  const handleEditWallet = () => {
    if (!currentWallet || !walletName || walletBalance === '') {
      toast({
        title: 'Error',
        description: 'Nama dan saldo dompet harus diisi.',
        variant: 'destructive',
      });
      return;
    }
    const newWallets = walletList.map((w) =>
        w.id === currentWallet.id
          ? { ...w, name: walletName, balance: Number(walletBalance) }
          : w
      );
    setWalletList(newWallets);
    initialWallets.splice(0, initialWallets.length, ...newWallets);

    toast({
      title: 'Sukses',
      description: 'Dompet berhasil diperbarui.',
    });
    setIsEditDialogOpen(false);
  };

  const handleDeleteWallet = (walletId: string) => {
    const newWallets = walletList.filter((w) => w.id !== walletId);
    setWalletList(newWallets);
    initialWallets.splice(0, initialWallets.length, ...newWallets);

    toast({
      title: 'Sukses',
      description: 'Dompet berhasil dihapus.',
    });
  };

  const openEditDialog = (wallet: Wallet) => {
    setCurrentWallet(wallet);
    setWalletName(wallet.name);
    setWalletBalance(wallet.balance);
    setIsEditDialogOpen(true);
  };

  const openAddDialog = () => {
    setCurrentWallet(null);
    setWalletName('');
    setWalletBalance('');
    setIsAddDialogOpen(true);
  };

  return (
    <div className="flex h-full flex-col gap-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <div>
            <h1 className="text-heading-2">Dompet</h1>
            <p className="text-muted-foreground">
              Kelola semua dompet dan rekening Anda.
            </p>
          </div>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button size="icon" onClick={openAddDialog}>
              <Plus />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tambah Dompet Baru</DialogTitle>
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
                <Label htmlFor="wallet-balance">Saldo Awal</Label>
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
              <DialogClose asChild>
                <Button variant="outline">Batal</Button>
              </DialogClose>
              <Button onClick={handleAddWallet}>Simpan</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>
      <div className="flex-1 space-y-4 overflow-y-auto">
        {walletList.map((wallet) => (
          <Card key={wallet.id}>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <CardTitle className="text-base font-medium">{wallet.name}</CardTitle>
                <p className="font-semibold text-muted-foreground">
                  Rp{wallet.balance.toLocaleString('id-ID')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => openEditDialog(wallet)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Anda yakin?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Tindakan ini tidak dapat diurungkan. Ini akan menghapus dompet secara permanen.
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
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ubah Dompet</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="edit-wallet-name">Nama Dompet</Label>
              <Input
                id="edit-wallet-name"
                value={walletName}
                onChange={(e) => setWalletName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-wallet-balance">Saldo</Label>
              <Input
                id="edit-wallet-balance"
                type="number"
                value={walletBalance}
                onChange={(e) => setWalletBalance(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
             <DialogClose asChild>
                <Button variant="outline">Batal</Button>
              </DialogClose>
            <Button onClick={handleEditWallet}>Simpan Perubahan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
