import type { Metadata } from 'next';
import { Playfair_Display, Outfit } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import { LanguageProvider } from '@/context/LanguageContext';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Fortune Money - Lì Xì Online',
  description: 'Share your lucky money with friends!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className={`${playfair.variable} ${outfit.variable} antialiased h-dvh flex flex-col bg-stone-50 font-sans overflow-hidden`}>
        <LanguageProvider>
          <Header />
          <div className="flex-1 min-h-0 overflow-y-auto">
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
