
'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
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
  DrawerDescription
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
import { goals as initialGoals, Goal } from '@/lib/data';
import { Plus, ArrowLeft, MoreVertical, X, LucideIcon, Plane, Camera, GraduationCap, Home, Car, Target, Pencil, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Progress } from '@/components/ui/progress';
import { formatCurrency, parseCurrency } from '@/lib/utils';

const getIconForGoal = (name: string): LucideIcon => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('liburan') || lowerName.includes('jepang')) return Plane;
    if (lowerName.includes('kamera') || lowerName.includes('gadget')) return Camera;
    if (lowerName.includes('pendidikan') || lowerName.includes('kuliah')) return GraduationCap;
    if (lowerName.includes('rumah') || lowerName.includes('dp')) return Home;
    if (lowerName.includes('mobil')) return Car;
    return Target;
}

const GoalForm = ({
  goal,
  onSubmit,
}: {
  goal?: Goal | null;
  onSubmit: (data: Omit<Goal, 'id' | 'icon'>) => void;
}) => {
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState<number>(0);
  const [formattedTarget, setFormattedTarget] = useState('');
  const [savedAmount, setSavedAmount] = useState<number>(0);
  const [formattedSaved, setFormattedSaved] = useState('');

  useEffect(() => {
    if (goal) {
      setName(goal.name);
      setTargetAmount(goal.targetAmount);
      setFormattedTarget(formatCurrency(goal.targetAmount));
      setSavedAmount(goal.savedAmount);
      setFormattedSaved(formatCurrency(goal.savedAmount));
    } else {
      setName('');
      setTargetAmount(0);
      setFormattedTarget('');
      setSavedAmount(0);
      setFormattedSaved('');
    }
  }, [goal]);

  const handleTargetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const numericValue = parseCurrency(rawValue);
    setTargetAmount(numericValue);
    setFormattedTarget(formatCurrency(rawValue));
  };
  
  const handleSavedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const numericValue = parseCurrency(rawValue);
    setSavedAmount(numericValue);
    setFormattedSaved(formatCurrency(rawValue));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || targetAmount === 0) {
      return;
    }
    onSubmit({ name, targetAmount: Number(targetAmount), savedAmount: Number(savedAmount) });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full">
        <div className="p-4 space-y-4">
            <div className="space-y-2">
                <Label htmlFor="goal-name">Nama Tujuan</Label>
                <Input
                    id="goal-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="cth. Liburan ke Jepang"
                    required
                />
            </div>
             <div className="space-y-2">
                <Label htmlFor="target-amount">Jumlah Target</Label>
                <Input
                    id="target-amount"
                    type="text"
                    pattern="[0-9]*"
                    value={formattedTarget}
                    onChange={handleTargetChange}
                    placeholder="Rp 0"
                    required
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="saved-amount">Sudah Terkumpul</Label>
                <Input
                    id="saved-amount"
                    type="text"
                    pattern="[0-9]*"
                    value={formattedSaved}
                    onChange={handleSavedChange}
                    placeholder="Rp 0"
                    required
                />
            </div>
        </div>
        <DrawerFooter className="mt-auto border-t">
            <Button type="submit" size="lg">Simpan Tujuan</Button>
        </DrawerFooter>
    </form>
  );
};

const EmptyState = ({ onAddClick }: { onAddClick: () => void }) => (
    <div className="flex flex-col items-center justify-center text-center p-8 h-[60dvh] fade-in">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-4">
            <Target className="h-10 w-10 text-primary" />
        </div>
        <h2 className="text-heading-2">Rencanakan Tujuan Finansial Anda</h2>
        <p className="text-muted-foreground mt-2 mb-6 max-w-sm">
            Apa impian Anda? Mulai tetapkan tujuan tabungan, lacak progresnya, dan wujudkan satu per satu.
        </p>
        <Button onClick={onAddClick}>
            <Plus className="mr-2 h-4 w-4" />
            Buat Tujuan Pertama
        </Button>
    </div>
);

export default function GoalsPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [goalList, setGoalList] = useState<Goal[]>(initialGoals);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentGoal, setCurrentGoal] = useState<Goal | null>(null);
  
  const totalSaved = useMemo(() => goalList.reduce((sum, goal) => sum + goal.savedAmount, 0), [goalList]);
  const totalTarget = useMemo(() => goalList.reduce((sum, goal) => sum + goal.targetAmount, 0), [goalList]);
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  const handleSaveGoal = (data: Omit<Goal, 'id' | 'icon'>) => {
    let newGoalList;
    const icon = getIconForGoal(data.name);

    if (currentGoal) {
      newGoalList = goalList.map((g) => (g.id === currentGoal.id ? { ...currentGoal, ...data, icon } : g));
       toast({ title: 'Tujuan diperbarui' });
    } else {
      const newGoal = { id: new Date().toISOString(), ...data, icon };
      newGoalList = [newGoal, ...goalList];
      toast({ title: 'Tujuan baru ditambahkan' });
    }

    setGoalList(newGoalList);
    initialGoals.splice(0, initialGoals.length, ...newGoalList);
    setIsDrawerOpen(false);
  };

  const handleDeleteGoal = (goalId: string) => {
    const newGoalList = goalList.filter((g) => g.id !== goalId);
    setGoalList(newGoalList);
    initialGoals.splice(0, initialGoals.length, ...newGoalList);
    toast({ title: 'Tujuan dihapus' });
  };

  const openDrawer = (goal: Goal | null) => {
    setCurrentGoal(goal);
    setIsDrawerOpen(true);
  };

  return (
    <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
      <header className="flex items-center justify-between p-4 fade-in">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <h1 className="text-heading-2">Tujuan Finansial</h1>
        </div>
        {goalList.length > 0 && (
            <DrawerTrigger asChild>
                <Button size="icon" onClick={() => openDrawer(null)}>
                    <Plus />
                </Button>
            </DrawerTrigger>
        )}
      </header>
      
      {goalList.length === 0 ? (
          <EmptyState onAddClick={() => openDrawer(null)} />
      ) : (
        <div className="space-y-4 p-4">
            <Card className="fade-in-up">
                <CardHeader>
                    <CardTitle className="text-body-sm font-medium text-muted-foreground">Total Progres Semua Tujuan</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold mb-2">Rp{totalSaved.toLocaleString('id-ID')}</p>
                    <Progress value={overallProgress} className="h-2 mb-1" />
                    <p className="text-caption text-muted-foreground">dari total target Rp{totalTarget.toLocaleString('id-ID')}</p>
                </CardContent>
            </Card>

            {goalList.map((goal, index) => {
            const Icon = goal.icon;
            const progress = (goal.savedAmount / goal.targetAmount) * 100;
            return (
                <Card key={goal.id} className="fade-in-up" style={{ animationDelay: `${100 + index * 100}ms` }}>
                <CardContent className="flex items-start justify-between p-4">
                    <div className="flex items-center gap-4 flex-1">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                        <p className="text-heading-3">{goal.name}</p>
                        <div className="mt-2 space-y-1">
                            <Progress value={progress} className="h-2" />
                            <p className="text-caption text-muted-foreground">
                                Rp{goal.savedAmount.toLocaleString('id-ID')} / {' '}
                                <span className="font-medium text-foreground">Rp{goal.targetAmount.toLocaleString('id-ID')}</span>
                            </p>
                        </div>
                    </div>
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="-mr-2 h-8 w-8 text-muted-foreground shrink-0">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DrawerTrigger asChild>
                            <DropdownMenuItem onClick={() => openDrawer(goal)}>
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
                                    <AlertDialogTitle>Hapus tujuan ini?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Progres tabungan untuk tujuan ini akan hilang. Tindakan ini tidak bisa dibatalkan.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Batal</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDeleteGoal(goal.id)}>
                                        Ya, Hapus Tujuan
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
      )}

      <DrawerContent className="max-w-lg mx-auto">
        <DrawerHeader className="text-left">
          <DrawerTitle>{currentGoal ? 'Ubah Tujuan' : 'Tujuan Finansial Baru'}</DrawerTitle>
          <DrawerDescription>Apa impian finansial yang ingin Anda wujudkan?</DrawerDescription>
           <DrawerClose asChild>
            <Button variant="ghost" size="icon" className="absolute right-4 top-3">
              <X className="h-4 w-4" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <GoalForm goal={currentGoal} onSubmit={handleSaveGoal} />
      </DrawerContent>
    </Drawer>
  );
}
