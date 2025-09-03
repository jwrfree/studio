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
import { assets as initialAssets, data } from '@/lib/data';
import type { Asset } from '@/lib/types';
import { Plus, Trash2, ArrowLeft, MoreVertical, Laptop, Car, Home, X, Calendar as CalendarIcon, Pencil } from 'lucide-react';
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
import { useHeader } from '@/context/header-context';


const AssetForm = ({
  asset,
  onSubmit,
  onClose,
}: {
  asset?: Asset | null;
  onSubmit: (data: Omit<Asset, 'id'>) => void;
  onClose: () => void;
}) => {
  const [name, setName] = useState('');
  const [currentValue, setCurrentValue] = useState<number>(0);
  const [formattedValue, setFormattedValue] = useState('');
  const [purchaseDate, setPurchaseDate] = useState<Date | undefined>(new Date());
  
  useEffect(() => {
      if (asset) {
        setName(asset.name);
        setCurrentValue(asset.currentValue);
        setFormattedValue(formatCurrency(asset.currentValue));
        setPurchaseDate(new Date(asset.purchaseDate));
      } else {
        setName('');
        setCurrentValue(0);
        setFormattedValue('');
        setPurchaseDate(new Date());
      }
  }, [asset]);

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const numericValue = parseCurrency(rawValue);
    setCurrentValue(numericValue);
    setFormattedValue(formatCurrency(rawValue));
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || currentValue === 0 || !purchaseDate) {
      return;
    }
    onSubmit({ name, currentValue: Number(currentValue), purchaseDate });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="p-4 space-y-4">
            <div className="space-y-2">
                <Label htmlFor="asset-name">Nama Aset</Label>
                <Input
                    id="asset-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="cth. MacBook Pro 16 inci"
                    required
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="asset-value">Nilai Saat Ini</Label>
                 <Input
                    id="asset-value"
                    type="text"
                    pattern="[0-9]*"
                    value={formattedValue}
                    onChange={handleValueChange}
                    placeholder="Rp 0"
                    required
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="purchase-date">Tanggal Perolehan</Label>
                 <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        variant={'outline'}
                        className={cn(
                            'w-full justify-start text-left font-normal',
                            !purchaseDate && 'text-muted-foreground'
                        )}
                        >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {purchaseDate ? format(purchaseDate, 'PPP', { locale: id }) : <span>Pilih tanggal</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                        mode="single"
                        selected={purchaseDate}
                        onSelect={setPurchaseDate}
                        disabled={(date) => date > new Date() || date < new Date('1990-01-01')}
                        initialFocus
                        />
                    </PopoverContent>
                </Popover>
            </div>
        </div>
        <DrawerFooter className="mt-auto border-t">
            <Button type="submit" size="lg">Simpan Aset</Button>
        </DrawerFooter>
    </form>
  );
};


export default function AssetsPage() {
  const { toast } = useToast();
  const { setHeaderAction } = useHeader();
  // State is now self-contained within the component
  const [assetList, setAssetList] = useState<Asset[]>(data.assets);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentAsset, setCurrentAsset] = useState<Asset | null>(null);
  
  const totalValue = useMemo(() => assetList.reduce((sum, asset) => sum + asset.currentValue, 0), [assetList]);

  // All data mutations now happen through setAssetList, which updates the local state.
  // This is a step towards fully controlled components.
  const handleSaveAsset = (newData: Omit<Asset, 'id'>) => {
    let newAssetList;
    if (currentAsset) {
      // Update existing asset
      newAssetList = assetList.map((a) => (a.id === currentAsset.id ? { ...a, ...newData } : a));
       toast({ title: 'Aset diperbarui' });
    } else {
      // Add new asset
      const newAsset = { id: new Date().toISOString(), ...newData };
      newAssetList = [newAsset, ...assetList];
      toast({ title: 'Aset ditambahkan' });
    }
    setAssetList(newAssetList);
    data.assets = newAssetList; // Sync with the global mutable data (temporary step)
  };

  const handleDeleteAsset = (assetId: string) => {
    const newAssetList = assetList.filter((a) => a.id !== assetId);
    setAssetList(newAssetList);
    data.assets = newAssetList; // Sync with the global mutable data (temporary step)
    toast({ title: 'Aset dihapus' });
  };

  const openDrawer = (asset: Asset | null) => {
    setCurrentAsset(asset);
    setIsDrawerOpen(true);
  };
  
  useEffect(() => {
    setHeaderAction({
      isVisible: true,
      onClick: () => openDrawer(null),
    });
    // Cleanup on unmount
    return () => setHeaderAction({ isVisible: false, onClick: () => {} });
  }, [setHeaderAction]);


  const getIconForAsset = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('macbook') || lowerName.includes('laptop')) return Laptop;
    if (lowerName.includes('mobil') || lowerName.includes('camry')) return Car;
    if (lowerName.includes('rumah') || lowerName.includes('properti')) return Home;
    return Laptop;
  }

  return (
    <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
      <div className="space-y-4 p-4">
        <Card>
            <CardHeader>
                <CardTitle className="text-body-sm font-medium text-muted-foreground">Total Nilai Aset</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold">Rp{totalValue.toLocaleString('id-ID')}</p>
            </CardContent>
        </Card>

        {assetList.map((asset) => {
          const Icon = getIconForAsset(asset.name);
          return (
            <Card key={asset.id}>
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                     <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-heading-3">{asset.name}</p>
                    <p className="text-body-sm text-muted-foreground">
                      Rp{asset.currentValue.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="-mr-2 h-8 w-8 text-muted-foreground">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                         <DropdownMenuItem onClick={() => openDrawer(asset)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            <span>Ubah</span>
                         </DropdownMenuItem>
                         <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    <span>Hapus</span>
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Hapus aset ini?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Tindakan ini tidak dapat diurungkan. Aset akan dihapus secara permanen dari daftar Anda.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Batal</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteAsset(asset.id)}>
                                    Ya, Hapus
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
          <DrawerTitle>{currentAsset ? 'Ubah Detail Aset' : 'Tambah Aset Baru'}</DrawerTitle>
           <DrawerClose asChild>
            <Button variant="ghost" size="icon" className="absolute right-4 top-3">
              <X className="h-4 w-4" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <AssetForm asset={currentAsset} onSubmit={handleSaveAsset} onClose={() => setIsDrawerOpen(false)} />
      </DrawerContent>
    </Drawer>
  );
}
