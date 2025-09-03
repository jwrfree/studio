
'use client';

import { useState } from 'react';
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
import { DateRange } from 'react-day-picker';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/data';

interface TransactionFiltersProps {
    onTypeChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
    onDateChange: (date: DateRange | undefined) => void;
    onReset: () => void;
}

export function TransactionFilters({ onTypeChange, onCategoryChange, onDateChange, onReset }: TransactionFiltersProps) {
    const [date, setDate] = useState<DateRange | undefined>()
    const [type, setType] = useState('all');
    const [category, setCategory] = useState('all');

    const handleDateChange = (newDate: DateRange | undefined) => {
        setDate(newDate);
        onDateChange(newDate);
    }
    
    const handleTypeChange = (newType: string) => {
        setType(newType);
        onTypeChange(newType);
    }

    const handleCategoryChange = (newCategory: string) => {
        setCategory(newCategory);
        onCategoryChange(newCategory);
    }

    const handleReset = () => {
        setDate(undefined);
        setType('all');
        setCategory('all');
        onReset();
    }

  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-4">
      <Select onValueChange={handleTypeChange} value={type}>
        <SelectTrigger className="flex-1">
          <SelectValue placeholder="Tipe" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Semua Tipe</SelectItem>
          <SelectItem value="income">Pemasukan</SelectItem>
          <SelectItem value="expense">Pengeluaran</SelectItem>
        </SelectContent>
      </Select>

      <Select onValueChange={handleCategoryChange} value={category}>
        <SelectTrigger className="flex-1">
          <SelectValue placeholder="Kategori" />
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

       <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={'outline'}
              className={cn(
                'flex-1 justify-start text-left font-normal',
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
              onSelect={handleDateChange}
              numberOfMonths={1}
            />
          </PopoverContent>
        </Popover>
        <Button variant="ghost" size="icon" onClick={handleReset}>
            <FilterX className="h-4 w-4" />
        </Button>
    </div>
  );
}
