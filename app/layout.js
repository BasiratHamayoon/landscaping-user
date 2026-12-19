import { Poppins, Playfair_Display } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import WhatsAppButton from '@/components/WhatsAppButton';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata = {
  title: 'The Maple Landscaping LLC | Luxury Landscape Architecture & Pools Dubai',
  description:
    'Premier luxury landscape architecture, infinity pools, bespoke pergolas, and horticultural estate management across Dubai, UAE by The Maple Landscaping LLC.',
  keywords: [
    'The Maple Landscaping',
    'Luxury Landscaping Dubai',
    'Swimming Pool Construction Dubai',
    'Pergolas Dubai',
    'Emirates Hills Landscaping',
    'Palm Jumeirah Gardens',
  ],
  authors: [{ name: 'The Maple Landscaping LLC' }],
  openGraph: {
    title: 'The Maple Landscaping LLC | Dubai Landscape Contractors',
    description:
      'Transforming private luxury villas and commercial developments into botanical architectural retreats in Dubai.',
    type: 'website',
    locale: 'en_AE',
    siteName: 'The Maple Landscaping LLC',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <body className="bg-slate-950 font-sans text-slate-100 antialiased selection:bg-emerald-500 selection:text-white" suppressHydrationWarning>
        <Providers>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}