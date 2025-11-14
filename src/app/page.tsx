import { QrHub } from '@/components/qr-hub';
import { Card, CardContent } from '@/components/ui/card';
import { AppFooter } from '@/components/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-background">
      <main className="flex flex-1 w-full flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-7xl">
          <header className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-primary font-headline sm:text-5xl">
              QR Hub
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Crea y personaliza códigos QR fácilmente.
            </p>
          </header>
          <Card className="w-full shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <QrHub />
            </CardContent>
          </Card>
          <AppFooter />
        </div>
      </main>
    </div>
  );
}
