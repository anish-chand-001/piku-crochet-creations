import { Inter } from 'next/font/google';
import { ReactNode } from 'react';
import { QueryProvider } from '@/providers/query-client-provider';
import { Toaster } from 'sonner';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata = {
  title: 'Piku Crochet Creations',
  description: 'Handcrafted crochet goods and bespoke creations',
  openGraph: {
    title: 'Piku Crochet Creations',
    description: 'Handcrafted crochet goods and bespoke creations',
    url: 'https://pikucrochet.vercel.app',
    siteName: 'Piku Crochet Creations',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Piku Crochet Creations',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={inter.variable + ' min-h-screen bg-background font-body text-foreground'}>
        <QueryProvider>
          {/* Session and Auth providers will be added via client components */}
          {children}
          <Toaster
            position="bottom-center"
            richColors
            closeButton
            toastOptions={{
              duration: 4000,
              className: 'bg-popover text-popover-foreground',
            }}
          />
        </QueryProvider>
      </body>
    </html>
  );
}