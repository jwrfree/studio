'use client';

import { useState } from 'react';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerFooter,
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
import { CalendarIcon, FilterX } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import type { DateRange } from 'react-day-picker';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/data';
import { Label } from '../ui/label';

interface TransactionFilterDrawerProps {
  children: React.ReactNode;
  onTypeChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onDateChange: (date: DateRange | undefined) => void;
  onReset: () => void;
}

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

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>{children}</DrawerTrigger>
      <DrawerContent className="max-w-lg mx-auto">
        <DrawerHeader>
          <DrawerTitle>Filter Transaksi</DrawerTitle>
        </DrawerHeader>
        <div className="p-4 space-y-4">
          <div className="space-y-2">
            <Label>Tipe</Label>
            <Select onValueChange={setType} value={type}>
              <SelectTrigger>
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
              <SelectTrigger>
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

          <div className="space-y-2">
            <Label>Rentang Tanggal</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={'outline'}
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
              <PopoverContent className="w-auto p-0" align="start">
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
        <DrawerFooter className="flex-row gap-2">
            <Button variant="ghost" className="w-full" onClick={handleReset}>
                <FilterX className="mr-2 h-4 w-4" />
                Reset
            </Button>
            <Button className="w-full" onClick={handleApply}>
                Terapkan Filter
            </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
