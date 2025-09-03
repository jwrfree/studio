import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Pengaturan</h1>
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
