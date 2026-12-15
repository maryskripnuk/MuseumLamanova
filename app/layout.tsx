import type { Metadata } from 'next';
import Script from 'next/script';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { SWRProvider } from '@/components/SWRProvider';
import './globals.css';
import './thread-cursor.css';

export const metadata: Metadata = {
  title: 'Музей Ламановой — архив моды и портновского искусства',
  description: 'Цифровой архив Музея моды и портновского искусства имени Н. П. Ламановой.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body><NuqsAdapter><SWRProvider>{children}</SWRProvider></NuqsAdapter><Script src="/thread-cursor.js" strategy="afterInteractive" /></body></html>;
}
