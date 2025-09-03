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
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { DateRange } from 'react-day-picker';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/data';

interface TransactionFiltersProps {
    onTypeChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
    onDateChange: (date: DateRange | undefined) => void;
}

export function TransactionFilters({ onTypeChange, onCategoryChange, onDateChange }: TransactionFiltersProps) {
    const [date, setDate] = useState<DateRange | undefined>()

    const handleDateChange = (newDate: DateRange | undefined) => {
        setDate(newDate);
        onDateChange(newDate);
    }
    
  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-4 p-4 bg-muted/50 rounded-lg">
      <Select onValueChange={onTypeChange} defaultValue="all">
        <SelectTrigger>
          <SelectValue placeholder="Tipe" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Semua Tipe</SelectItem>
          <SelectItem value="income">Pemasukan</SelectItem>
          <SelectItem value="expense">Pengeluaran</SelectItem>
        </SelectContent>
      </Select>

      <Select onValueChange={onCategoryChange} defaultValue="all">
        <SelectTrigger>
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
                'justify-start text-left font-normal',
                !date && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, 'LLL dd, y')} -{' '}
                    {format(date.to, 'LLL dd, y')}
                  </>
                ) : (
                  format(date.from, 'LLL dd, y')
                )
              ) : (
                <span>Pilih tanggal</span>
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
    </div>
  );
}
