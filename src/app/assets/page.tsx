
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AssetsPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Aset</h1>
        <p className="text-muted-foreground">Kelola aset dan investasi Anda.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Segera Hadir</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Halaman ini sedang dalam pengembangan.</p>
        </CardContent>
      </Card>
    </div>
  );
}
