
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
import { liabilities as initialLiabilities, Liability } from '@/lib/data';
import { Plus, Trash2, ArrowLeft, MoreVertical, X, Calendar as CalendarIcon, LucideIcon, Home, Car, BookOpen, CreditCard, Pencil } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { cn, formatCurrency, parseCurrency } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Progress } from '@/components/ui/progress';

const iconMap: { [key: string]: LucideIcon } = {
  Home,
  Car,
  BookOpen,
  CreditCard,
};

const LiabilityForm = ({
  liability,
  onSubmit,
}: {
  liability?: Liability | null;
  onSubmit: (data: Omit<Liability, 'id' | 'icon'>) => void;
}) => {
  const [name, setName] = useState('');
  const [totalAmount, setTotalAmount] = useState<number>(0);
  const [formattedTotalAmount, setFormattedTotalAmount] = useState('');
  const [paidAmount, setPaidAmount] = useState<number>(0);
  const [formattedPaidAmount, setFormattedPaidAmount] = useState('');
  const [nextDueDate, setNextDueDate] = useState<Date | undefined>(new Date());

  useEffect(() => {
    if (liability) {
      setName(liability.name);
      setTotalAmount(liability.totalAmount);
      setFormattedTotalAmount(formatCurrency(liability.totalAmount));
      setPaidAmount(liability.paidAmount);
      setFormattedPaidAmount(formatCurrency(liability.paidAmount));
      setNextDueDate(new Date(liability.nextDueDate));
    } else {
      setName('');
      setTotalAmount(0);
      setFormattedTotalAmount('');
      setPaidAmount(0);
      setFormattedPaidAmount('');
      setNextDueDate(new Date());
    }
  }, [liability]);

  const handleTotalAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const numericValue = parseCurrency(rawValue);
    setTotalAmount(numericValue);
    setFormattedTotalAmount(formatCurrency(rawValue));
  };
  
  const handlePaidAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const numericValue = parseCurrency(rawValue);
    setPaidAmount(numericValue);
    setFormattedPaidAmount(formatCurrency(rawValue));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || totalAmount === 0 || !nextDueDate) {
      return;
    }
    onSubmit({ name, totalAmount: Number(totalAmount), paidAmount: Number(paidAmount), nextDueDate });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="p-4 space-y-4">
            <div className="space-y-2">
                <Label htmlFor="liability-name">Nama Liabilitas</Label>
                <Input
                    id="liability-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="cth. Cicilan KPR Rumah"
                    required
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="total-amount">Total Utang</Label>
                    <Input
                        id="total-amount"
                        type="text"
                        pattern="[0-9]*"
                        value={formattedTotalAmount}
                        onChange={handleTotalAmountChange}
                        placeholder="Rp 0"
                        required
                    />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="paid-amount">Sudah Dibayar</Label>
                    <Input
                        id="paid-amount"
                        type="text"
                        pattern="[0-9]*"
                        value={formattedPaidAmount}
                        onChange={handlePaidAmountChange}
                        placeholder="Rp 0"
                        required
                    />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="due-date">Jatuh Tempo Berikutnya</Label>
                 <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        variant={'outline'}
                        className={cn(
                            'w-full justify-start text-left font-normal',
                            !nextDueDate && 'text-muted-foreground'
                        )}
                        >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {nextDueDate ? format(nextDueDate, 'PPP', { locale: id }) : <span>Pilih tanggal</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                        mode="single"
                        selected={nextDueDate}
                        onSelect={setNextDueDate}
                        initialFocus
                        />
                    </PopoverContent>
                </Popover>
            </div>
        </div>
        <DrawerFooter className="mt-auto border-t">
            <Button type="submit" size="lg">Simpan</Button>
        </DrawerFooter>
    </form>
  );
};

const getIconForLiability = (name: string): LucideIcon => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('rumah') || lowerName.includes('kpr')) return Home;
    if (lowerName.includes('mobil')) return Car;
    if (lowerName.includes('pendidikan') || lowerName.includes('kuliah')) return BookOpen;
    if (lowerName.includes('kartu kredit')) return CreditCard;
    return CreditCard;
}


export default function LiabilitiesPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [liabilityList, setLiabilityList] = useState<Liability[]>(initialLiabilities);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentLiability, setCurrentLiability] = useState<Liability | null>(null);
  
  const totalOutstanding = useMemo(() => liabilityList.reduce((sum, l) => sum + (l.totalAmount - l.paidAmount), 0), [liabilityList]);

  const handleSaveLiability = (data: Omit<Liability, 'id' | 'icon'>) => {
    let newLiabilityList;
    const icon = getIconForLiability(data.name);

    if (currentLiability) {
      newLiabilityList = liabilityList.map((l) => (l.id === currentLiability.id ? { ...currentLiability, ...data, icon } : l));
       toast({ title: 'Liabilitas diperbarui' });
    } else {
      const newLiability = { id: new Date().toISOString(), ...data, icon };
      newLiabilityList = [newLiability, ...liabilityList];
      toast({ title: 'Liabilitas ditambahkan' });
    }

    setLiabilityList(newLiabilityList);
    initialLiabilities.splice(0, initialLiabilities.length, ...newLiabilityList);
    setIsDrawerOpen(false);
  };

  const handleDeleteLiability = (liabilityId: string) => {
    const newLiabilityList = liabilityList.filter((l) => l.id !== liabilityId);
    setLiabilityList(newLiabilityList);
    initialLiabilities.splice(0, initialLiabilities.length, ...newLiabilityList);
    toast({ title: 'Liabilitas dihapus' });
  };

  const openDrawer = (liability: Liability | null) => {
    setCurrentLiability(liability);
    setIsDrawerOpen(true);
  };

  return (
    <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
      <header className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <h1 className="text-heading-2">Liabilitas Anda</h1>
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
                <CardTitle className="text-body-sm font-medium text-muted-foreground">Total Sisa Utang</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold">Rp{totalOutstanding.toLocaleString('id-ID')}</p>
            </CardContent>
        </Card>

        {liabilityList.map((liability) => {
          const Icon = liability.icon;
          const progress = liability.totalAmount > 0 ? (liability.paidAmount / liability.totalAmount) * 100 : 0;
          return (
            <div key={liability.id}>
                <Card>
                <CardContent className="flex items-start justify-between p-4">
                    <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                        <p className="text-heading-3">{liability.name}</p>
                        <div className="mt-2 space-y-1">
                            <Progress value={progress} className="h-2" />
                            <p className="text-caption text-muted-foreground">
                                Terbayar Rp{liability.paidAmount.toLocaleString('id-ID')} dari {' '}
                                <span className="font-medium text-foreground">Rp{liability.totalAmount.toLocaleString('id-ID')}</span>
                            </p>
                        </div>
                    </div>
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="-mr-2 h-8 w-8 text-muted-foreground">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DrawerTrigger asChild>
                            <DropdownMenuItem onClick={() => openDrawer(liability)}>
                                <Pencil className="mr-2 h-4 w-4" />
                                <span>Ubah</span>
                            </DropdownMenuItem>
                            </DrawerTrigger>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        <span>Hapus</span>
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Hapus liabilitas ini?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Tindakan ini akan menghapus data liabilitas secara permanen. Pastikan semua cicilan sudah lunas.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Batal</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDeleteLiability(liability.id)}>
                                        Ya, Hapus
                                    </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </CardContent>
                </Card>
            </div>
          );
        })}
      </div>

      <DrawerContent className="max-w-lg mx-auto">
        <DrawerHeader className="text-left">
          <DrawerTitle>{currentLiability ? 'Ubah Liabilitas' : 'Tambah Liabilitas Baru'}</DrawerTitle>
           <DrawerClose asChild>
            <Button variant="ghost" size="icon" className="absolute right-4 top-3">
              <X className="h-4 w-4" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <LiabilityForm liability={currentLiability} onSubmit={handleSaveLiability} />
      </DrawerContent>
    </Drawer>
  );
}
