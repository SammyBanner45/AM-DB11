import type { Metadata } from 'next';
import { Orbitron, Rajdhani } from 'next/font/google';
import './globals.css';
import { clsx } from 'clsx';
import SmoothScroll from '../components/SmoothScroll';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aston Martin DB11 | Grand Touring Redefined',
  description: 'Experience the Aston Martin DB11. A timeless grand tourer designed for motion even at rest.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={clsx(
          orbitron.variable,
          rajdhani.variable,
          'bg-aston-black text-white antialiased selection:bg-aston-gold selection:text-black font-rajdhani'
        )}
      >
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
