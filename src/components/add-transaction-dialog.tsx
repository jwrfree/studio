
'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEffect, useState } from 'react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { Textarea } from '@/components/ui/textarea';
import { categories, wallets } from '@/lib/data';
import type { Transaction, Category } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';

const CategorySelector = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => {
  return (
    <ScrollArea className="h-48">
      <RadioGroup value={value} onValueChange={onChange} className="grid grid-cols-3 gap-2">
        {Object.values(categories).map((cat: Category) => (
          <RadioGroupItem key={cat.name} value={cat.name} className="sr-only" id={`cat-${cat.name}`} />
          <Label
            htmlFor={`cat-${cat.name}`}
            className={cn(
                "flex flex-col items-center justify-center gap-2 rounded-lg p-2 border-2 border-muted bg-popover hover:bg-accent hover:text-accent-foreground cursor-pointer",
                value === cat.name && "border-primary"
            )}
          >
            <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", cat.bgColor)}>
                <cat.icon className={cn("h-5 w-5", cat.color)} />
            </div>
            <span className="text-xs font-medium text-center">{cat.name}</span>
          </Label>
        ))}
      </RadioGroup>
    </ScrollArea>
  );
};


const transactionFormSchema = z.object({
  amount: z.coerce.number().positive('Jumlah harus positif'),
  category: z.string().min(1, 'Kategori harus diisi'),
  type: z.enum(['income', 'expense']),
  wallet: z.string().min(1, 'Dompet harus diisi'),
  date: z.date({ required_error: 'Tanggal harus diisi' }),
  description: z.string().min(3, 'Deskripsi minimal 3 karakter').max(100, 'Deskripsi maksimal 100 karakter'),
});

type TransactionFormValues = z.infer<typeof transactionFormSchema>;

interface AddTransactionFormProps {
  transaction?: Transaction;
  onSubmit: (data: Transaction | Omit<Transaction, 'id'>) => void;
  onCancel: () => void;
}

const defaultValues = {
  type: 'expense' as 'expense' | 'income',
  date: new Date(),
  amount: 0,
  description: '',
  category: '',
  wallet: '',
};

export function AddTransactionForm({ transaction, onSubmit, onCancel }: AddTransactionFormProps) {
  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: transaction ? { ...transaction, date: new Date(transaction.date) } : defaultValues,
  });

  const [transactionType, setTransactionType] = useState(form.getValues('type'));

  useEffect(() => {
    if (!transaction) {
      form.reset(defaultValues);
      setTransactionType(defaultValues.type);
    } else {
      form.reset({ ...transaction, date: new Date(transaction.date) });
      setTransactionType(transaction.type);
    }
  }, [transaction, form]);


  function handleFormSubmit(data: TransactionFormValues) {
    if (transaction) {
      onSubmit({ ...transaction, ...data });
    } else {
      onSubmit(data);
    }
  }

  return (
     <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
            <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Tipe Transaksi</FormLabel>
                     <Controller
                        control={form.control}
                        name="type"
                        render={({ field }) => (
                            <RadioGroup 
                                className="grid grid-cols-2 gap-2" 
                                value={field.value} 
                                onValueChange={(value) => {
                                    field.onChange(value);
                                    setTransactionType(value as 'income' | 'expense');
                                }}
                            >
                                <RadioGroupItem value="expense" id="expense" className="peer sr-only" />
                                <Label htmlFor="expense" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    Pengeluaran
                                </Label>
                                <RadioGroupItem value="income" id="income" className="peer sr-only" />
                                <Label htmlFor="income" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    Pemasukan
                                </Label>
                            </RadioGroup>
                        )}
                    />
                    <FormMessage />
                    </FormItem>
                )}
            />
             <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Jumlah</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Rp 0" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Kategori</FormLabel>
                        <FormControl>
                           <CategorySelector value={field.value} onChange={field.onChange} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
            control={form.control}
            name="wallet"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Dompet</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Pilih dompet" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    {wallets.map((wallet) => (
                        <SelectItem key={wallet.id} value={wallet.name}>
                        {wallet.name}
                        </SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
             <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Tanggal</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={'outline'}
                          className={cn(
                            'w-full justify-start text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value ? (
                            format(field.value, 'PPP', { locale: id })
                          ) : (
                            <span>Pilih tanggal</span>
                          )}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date > new Date() || date < new Date('2000-01-01')
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Deskripsi Singkat</FormLabel>
                  <FormControl>
                    <Textarea placeholder="cth. Makan siang di kantor" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 gap-2 pt-2">
                <Button variant="outline" type="button" onClick={onCancel}>Batal</Button>
                <Button type="submit">Simpan</Button>
            </div>
        </form>
    </Form>
  );
}
