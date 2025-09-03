
'use client';

import { useState, useEffect } from 'react';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, FilterX, X } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import type { DateRange } from 'react-day-picker';
import { format, startOfMonth, endOfMonth, startOfDay } from 'date-fns';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/data';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';

interface TransactionFilterDrawerProps {
  children: React.ReactNode;
  onTypeChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onDateChange: (date: DateRange | undefined) => void;
  onReset: () => void;
}

const QuickDateRange = ({ label, onClick }: { label: string; onClick: () => void }) => (
    <Button variant="outline" size="sm" className="flex-1" onClick={onClick}>
        {label}
    </Button>
);

export function TransactionFilterDrawer({
  children,
  onTypeChange,
  onCategoryChange,
  onDateChange,
  onReset,
}: TransactionFilterDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [date, setDate] = useState<DateRange | undefined>();
  const [type, setType] = useState('all');
  const [category, setCategory] = useState('all');
  const [isFiltered, setIsFiltered] = useState(false);

  useEffect(() => {
    setIsFiltered(date !== undefined || type !== 'all' || category !== 'all');
  }, [date, type, category]);

  const handleApply = () => {
    onDateChange(date);
    onTypeChange(type);
    onCategoryChange(category);
    setIsOpen(false);
  };

  const handleReset = () => {
    setDate(undefined);
    setType('all');
    setCategory('all');
    onReset();
    setIsOpen(false);
  };
  
  const setThisMonth = () => {
      const today = new Date();
      setDate({ from: startOfMonth(today), to: endOfMonth(today) });
  };
  
  const setToday = () => {
      const today = new Date();
      setDate({ from: startOfDay(today), to: startOfDay(today) });
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>{children}</DrawerTrigger>
      <DrawerContent className="max-w-lg mx-auto">
        <DrawerHeader className="text-left">
          <DrawerTitle>Filter Transaksi</DrawerTitle>
           <DrawerClose asChild>
            <Button variant="ghost" size="icon" className="absolute right-4 top-3">
              <X className="h-4 w-4" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <div className="p-4 space-y-6">
          <div className="space-y-2">
            <Label>Tipe</Label>
            <Select onValueChange={setType} value={type}>
              <SelectTrigger variant="filled">
                <SelectValue placeholder="Pilih Tipe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Tipe</SelectItem>
                <SelectItem value="income">Pemasukan</SelectItem>
                <SelectItem value="expense">Pengeluaran</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Kategori</Label>
            <Select onValueChange={setCategory} value={category}>
              <SelectTrigger variant="filled">
                <SelectValue placeholder="Pilih Kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                {Object.values(categories).map((cat) => (
                  <SelectItem key={cat.name} value={cat.name}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Separator />

          <div className="space-y-2">
            <Label>Rentang Tanggal</Label>
            <div className="flex gap-2 mb-2">
                <QuickDateRange label="Hari Ini" onClick={setToday} />
                <QuickDateRange label="Bulan Ini" onClick={setThisMonth} />
            </div>
            <div className="relative">
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant={'filled'}
                            className={cn(
                                'w-full justify-start text-left font-normal',
                                !date && 'text-muted-foreground'
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date?.from ? (
                                date.to ? (
                                <>
                                    {format(date.from, 'd LLL y')} - {format(date.to, 'd LLL y')}
                                </>
                                ) : (
                                format(date.from, 'd LLL y')
                                )
                            ) : (
                                <span>Pilih rentang tanggal</span>
                            )}
                        </Button>
                    </PopoverTrigger>
                     {date && (
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                            onClick={() => setDate(undefined)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    )}
                    <PopoverContent className="w-auto p-0" align="center">
                        <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={date?.from}
                        selected={date}
                        onSelect={setDate}
                        numberOfMonths={1}
                        />
                    </PopoverContent>
                </Popover>
            </div>
          </div>
        </div>
        <DrawerFooter className="flex-row gap-2 pt-4">
            <Button variant="outline" className="w-full" onClick={handleReset}>
                <FilterX className="mr-2 h-4 w-4" />
                Reset Semua
            </Button>
            <Button className="w-full" onClick={handleApply} disabled={!isFiltered}>
                Terapkan Filter
            </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
