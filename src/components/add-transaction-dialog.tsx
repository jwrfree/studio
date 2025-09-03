'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Wand2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { categories, wallets } from '@/lib/data';
import type { Transaction, Category, TransactionParseResult } from '@/lib/types';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { parseTransaction } from '@/ai/flows/transaction-parser-flow';
import { useToast } from '@/hooks/use-toast';

const CategorySelector = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => {
  return (
    <ScrollArea className="h-32">
      <RadioGroup value={value} onValueChange={onChange} className="grid grid-cols-4 gap-2">
        {Object.values(categories).map((cat: Category) => (
          <div key={cat.name}>
            <RadioGroupItem value={cat.name} className="sr-only" id={`cat-${cat.name}`} />
            <Label
              htmlFor={`cat-${cat.name}`}
              className={cn(
                  "flex flex-col items-center justify-center gap-1 rounded-lg p-2 border-2 border-muted bg-popover hover:bg-accent hover:text-accent-foreground cursor-pointer h-20",
                  value === cat.name && "border-primary"
              )}
            >
              <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", cat.bgColor)}>
                  <cat.icon className={cn("h-4 w-4", cat.color)} />
              </div>
              <span className="text-xs font-medium text-center leading-tight">{cat.name}</span>
            </Label>
          </div>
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
  const { toast } = useToast();
  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: transaction ? { ...transaction, date: new Date(transaction.date) } : defaultValues,
  });

  const [transactionType, setTransactionType] = useState(form.getValues('type'));
  const [naturalLanguageInput, setNaturalLanguageInput] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const amountValue = form.watch('amount');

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
    form.reset();
  }

  const handleMagicFill = async () => {
    if (!naturalLanguageInput) return;
    setIsParsing(true);
    try {
      const result: TransactionParseResult = await parseTransaction({ query: naturalLanguageInput });
      form.setValue('amount', result.amount);
      form.setValue('description', result.description);

      // Check if suggested category exists, otherwise leave it blank
      const categoryExists = Object.values(categories).some(c => c.name === result.category);
      if (categoryExists) {
        form.setValue('category', result.category);
      } else {
         form.setValue('category', '');
         toast({ title: "Info", description: `Kategori "${result.category}" tidak ditemukan, silakan pilih manual.`});
      }

       // Check if suggested wallet exists
      const walletExists = wallets.some(w => w.name.toLowerCase() === result.wallet.toLowerCase());
      if (walletExists) {
          const matchedWallet = wallets.find(w => w.name.toLowerCase() === result.wallet.toLowerCase());
          if (matchedWallet) {
              form.setValue('wallet', matchedWallet.name);
          }
      } else {
          form.setValue('wallet', '');
          toast({ title: "Info", description: `Dompet "${result.wallet}" tidak ditemukan, silakan pilih manual.`});
      }

      toast({ title: "Sukses", description: "Formulir telah diisi secara otomatis."});

    } catch (error) {
      console.error('Failed to parse transaction:', error);
      toast({ title: "Gagal", description: "Tidak dapat memproses input. Coba lagi.", variant: 'destructive'});
    } finally {
      setIsParsing(false);
    }
  }

  return (
     <form onSubmit={form.handleSubmit(handleFormSubmit)} className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="space-y-2">
                <Label>Coba cara cepat ✨</Label>
                <div className="relative">
                    <Textarea 
                        placeholder="cth. Kopi di Starbucks 55rb pakai Kartu Kredit"
                        value={naturalLanguageInput}
                        onChange={(e) => setNaturalLanguageInput(e.target.value)}
                        rows={2}
                    />
                    <Button 
                        size="icon" 
                        className="absolute right-2 bottom-2 h-8 w-8" 
                        type="button"
                        onClick={handleMagicFill}
                        disabled={isParsing || !naturalLanguageInput}
                    >
                        {isParsing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                    </Button>
                </div>
            </div>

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
                        <div>
                            <RadioGroupItem value="expense" id="expense" className="peer sr-only" />
                            <Label htmlFor="expense" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                Pengeluaran
                            </Label>
                        </div>
                        <div>
                            <RadioGroupItem value="income" id="income" className="peer sr-only" />
                            <Label htmlFor="income" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                Pemasukan
                            </Label>
                        </div>
                    </RadioGroup>
                )}
            />
            
            <Controller
              control={form.control}
              name="amount"
              render={({ field }) => (
                <div className="relative text-center">
                   <span className={cn(
                       "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-muted-foreground transition-opacity",
                       amountValue > 0 ? 'opacity-0' : 'opacity-100'
                    )}>
                        Rp 0
                    </span>
                    <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(e.target.valueAsNumber || 0)}
                        className="h-auto w-full border-none bg-transparent text-center text-4xl font-bold focus-visible:ring-0 focus-visible:ring-offset-0"
                        placeholder="Rp 0"
                    />
                </div>
              )}
            />
            
            <Controller
                control={form.control}
                name="category"
                render={({ field }) => (
                    <CategorySelector value={field.value} onChange={field.onChange} />
                )}
            />
            <div className="grid grid-cols-[auto_1fr] items-center gap-3">
                 <Label>Dompet</Label>
                <Controller
                control={form.control}
                name="wallet"
                render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Pilih dompet" />
                        </SelectTrigger>
                        <SelectContent>
                        {wallets.map((wallet) => (
                            <SelectItem key={wallet.id} value={wallet.name}>
                            {wallet.name}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                )}
                />
            </div>
            
            <div className="grid grid-cols-[auto_1fr] items-center gap-3">
                 <Label>Deskripsi</Label>
                 <Controller
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <Input placeholder="Tulis deskripsi singkat..." {...field} />
                    )}
                    />
            </div>

            <div className="grid grid-cols-[auto_1fr] items-center gap-3">
                <Label>Tanggal</Label>
                <Controller
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <Popover>
                        <PopoverTrigger asChild>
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
                  )}
                />
            </div>
        </div>
        <div className="p-4 mt-auto border-t">
            <Button type="submit" className="w-full" size="lg">Simpan Transaksi</Button>
        </div>
    </form>
  );
}
