
'use client';

import { useState, useMemo, useEffect } from 'react';
import { budgets as initialBudgets, categories } from '@/lib/data';
import type { Budget } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn, formatCurrency, parseCurrency } from '@/lib/utils';
import { PiggyBank, Plus, X, Pencil } from 'lucide-react';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerFooter,
  DrawerClose,
  DrawerDescription,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useTransactions } from '@/context/transaction-context';
import { useAddTransactionDrawer } from '@/components/dashboard/add-transaction-drawer';

const BudgetForm = ({
  budget,
  onSubmit,
  existingCategories,
}: {
  budget?: Omit<Budget, 'spent'>;
  onSubmit: (data: Omit<Budget, 'spent'>) => void;
  existingCategories: string[];
}) => {
  const [category, setCategory] = useState(budget?.category || '');
  const [limit, setLimit] = useState<number>(budget?.limit || 0);
  const [formattedLimit, setFormattedLimit] = useState(formatCurrency(budget?.limit || 0));

  useEffect(() => {
    if (budget) {
      setCategory(budget.category);
      setLimit(budget.limit);
      setFormattedLimit(formatCurrency(budget.limit));
    } else {
      setCategory('');
      setLimit(0);
      setFormattedLimit('');
    }
  }, [budget]);

  const handleLimitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const numericValue = parseCurrency(rawValue);
    setLimit(numericValue);
    setFormattedLimit(formatCurrency(rawValue));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || limit === 0) {
      // Basic validation
      return;
    }
    onSubmit({ category, limit: Number(limit) });
  };
  
  const availableCategories = Object.values(categories)
    .filter(cat => !existingCategories.includes(cat.name) || (budget && cat.name === budget.category));


  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="p-4 space-y-4">
            <div className="space-y-2">
                <Label htmlFor="category">Kategori</Label>
                <Select
                    value={category}
                    onValueChange={setCategory}
                    required
                    disabled={!!budget} // Disable if editing
                >
                    <SelectTrigger id="category">
                    <SelectValue placeholder="Pilih Kategori Anggaran" />
                    </SelectTrigger>
                    <SelectContent>
                    {availableCategories.map((cat) => (
                        <SelectItem key={cat.name} value={cat.name}>
                        {cat.name}
                        </SelectItem>
                    ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="limit">Batas Anggaran</Label>
                <Input
                    id="limit"
                    type="text"
                    pattern="[0-9]*"
                    value={formattedLimit}
                    onChange={handleLimitChange}
                    placeholder="cth. Rp 2.000.000"
                    required
                />
            </div>
        </div>
        <DrawerFooter className="mt-auto">
            <Button type="submit" size="lg">Simpan Anggaran</Button>
        </DrawerFooter>
    </form>
  );
};

const EmptyState = ({ onAddClick }: { onAddClick: () => void }) => (
    <div className="flex flex-col items-center justify-center text-center p-8 h-[60dvh] fade-in">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-4">
            <PiggyBank className="h-10 w-10 text-primary" />
        </div>
        <h2 className="text-heading-2">Buat Anggaran Pertama Anda</h2>
        <p className="text-muted-foreground mt-2 mb-6 max-w-sm">
            Mulai lacak pengeluaran Anda berdasarkan kategori untuk mengontrol keuangan dan mencapai tujuan finansial.
        </p>
        <Button onClick={onAddClick}>
            <Plus className="mr-2 h-4 w-4" />
            Buat Anggaran
        </Button>
    </div>
);


export default function BudgetsPage() {
  const [budgetList, setBudgetList] = useState<Omit<Budget, 'spent'>[]>(initialBudgets);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [budgetToEdit, setBudgetToEdit] = useState<Omit<Budget, 'spent'> | undefined>(undefined);
  const { toast } = useToast();
  const { transactions } = useTransactions();
  const { setIsOpen: setIsAddTransactionOpen } = useAddTransactionDrawer();

  const openDrawer = (budget?: Omit<Budget, 'spent'>) => {
    setBudgetToEdit(budget);
    setIsDrawerOpen(true);
  };

  const handleSaveBudget = (data: Omit<Budget, 'spent'>) => {
    const isEditing = !!budgetToEdit;
    
    let newBudgetList;
    if (isEditing) {
        newBudgetList = budgetList.map(b => b.category === data.category ? { ...b, ...data } : b);
        toast({ title: 'Anggaran diperbarui' });
    } else {
        newBudgetList = [data, ...budgetList];
        toast({ title: 'Anggaran berhasil dibuat' });
    }

    setBudgetList(newBudgetList);
    initialBudgets.splice(0, initialBudgets.length, ...newBudgetList); // Update source data
    setIsDrawerOpen(false);
    setBudgetToEdit(undefined);
  };
  
  const budgetData = useMemo(() => {
    return budgetList.map(budget => {
      const spent = transactions
        .filter(t => t.type === 'expense' && t.category === budget.category)
        .reduce((sum, t) => sum + t.amount, 0);
      return { ...budget, spent };
    });
  }, [budgetList, transactions]);

  useEffect(() => {
    const header = document.getElementById('main-header');
    if (header) {
      if (budgetData.length > 0) {
        header.querySelector('#header-action-button')?.classList.remove('hidden');
        header.querySelector('#header-action-button')?.addEventListener('click', () => openDrawer());
      } else {
        header.querySelector('#header-action-button')?.classList.add('hidden');
      }
    }
  }, [budgetData]);

  return (
    <>
      <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        {budgetData.length === 0 ? (
            <EmptyState onAddClick={() => openDrawer()} />
        ) : (
            <div className="grid gap-4 p-4 md:grid-cols-2">
                {budgetData.map((budget, index) => {
                const category = Object.values(categories).find(c => c.name === budget.category);
                const percentage = (budget.spent / budget.limit) * 100;
                const isOverBudget = percentage > 100;

                return (
                    <div key={budget.category} className="fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                        <Card className="relative cursor-pointer hover:bg-muted/50 group" onClick={() => openDrawer(budget)}>
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Pencil className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-2 pr-12">
                                {category ? (
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                                        <category.icon className={cn("h-5 w-5", category.color)} />
                                    </div>
                                ) : (
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                                    <PiggyBank className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                )}
                                <div className="flex-1">
                                    <CardTitle>{budget.category}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="mb-2">
                                    <Progress value={Math.min(percentage, 100)} className={cn('h-2', isOverBudget && '[&>div]:bg-destructive')} />
                                </div>
                                <div className="text-body-sm text-muted-foreground">
                                    <span className={cn("font-semibold", isOverBudget ? 'text-destructive' : 'text-foreground')}>
                                        Rp{budget.spent.toLocaleString('id-ID')}
                                    </span>
                                    <span> / Rp{budget.limit.toLocaleString('id-ID')}</span>
                                </div>
                                {isOverBudget && (
                                <p className="text-caption text-destructive mt-1">Anda telah melebihi anggaran!</p>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                );
                })}
            </div>
        )}
         <DrawerContent className="max-w-lg mx-auto">
            <DrawerHeader className="text-left">
                <DrawerTitle>{budgetToEdit ? 'Ubah Anggaran' : 'Buat Anggaran Baru'}</DrawerTitle>
                <DrawerDescription>
                    Atur batas pengeluaran bulanan untuk sebuah kategori.
                </DrawerDescription>
                <DrawerClose asChild>
                    <Button variant="ghost" size="icon" className="absolute right-4 top-3">
                    <X className="h-4 w-4" />
                    </Button>
                </DrawerClose>
            </DrawerHeader>
            <BudgetForm onSubmit={handleSaveBudget} budget={budgetToEdit} existingCategories={budgetList.map(b => b.category)} />
        </DrawerContent>
      </Drawer>
    </>
  );
}
