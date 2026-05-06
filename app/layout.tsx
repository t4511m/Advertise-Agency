import type { Metadata } from 'next';
import { Bebas_Neue, Fraunces, DM_Sans, Space_Mono } from 'next/font/google';
import './globals.css';

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['SOFT', 'WONK', 'opsz'],
});
const dm = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  display: 'swap',
});
const mono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Warna Warni Media — Billboard & OOH Advertising Indonesia Since 1975',
  description:
    "Indonesia's premier Out-of-Home advertising company. Billboard, Videotron, Neonbox across Jakarta, Surabaya, Bandung, Denpasar, Medan & Makassar.",
  keywords: [
    'billboard jakarta',
    'reklame indonesia',
    'videotron',
    'OOH advertising',
    'warna warni media',
  ],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'Warna Warni Media',
    title: 'Warna Warni Media — Billboard & OOH Advertising Indonesia Since 1975',
    description:
      "Indonesia's premier Out-of-Home advertising company since 1975.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${bebas.variable} ${fraunces.variable} ${dm.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
