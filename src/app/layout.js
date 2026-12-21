import { Montserrat, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--f1',
  display: 'swap',
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--f2',
  display: 'swap',
});

export const metadata = {
  title: 'Gharsaaj — Contractor App',
  description:
    'Gharsaaj contractor app: 24 mobile screens for site work, milestones, estimates, approvals and payments, for Designer, Client and Contractor roles.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#eceef2',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${devanagari.variable}`}>
      <body>{children}</body>
    </html>
  );
}
