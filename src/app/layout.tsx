import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'The Hazelnut Factory — Artisanal Sweets & Premium Gifting',
  description: 'Indulge in the exquisite flavours of THF delicacies — artisanal sweets, baklava, cookies, savouries, and premium gift boxes. Crafted with culinary expertise and cultural inspiration.',
  keywords: 'hazelnut factory, artisanal sweets, baklava, gift boxes, lucknow sweets, premium gifting',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />

        {/* Botpress Webchat */}
        <Script
          src="https://cdn.botpress.cloud/webchat/v3.6/inject.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://files.bpcontent.cloud/2026/03/23/11/20260323110808-4HG9TILT.js"
          strategy="afterInteractive"
          defer
        />
      </body>
    </html>
  );
}
