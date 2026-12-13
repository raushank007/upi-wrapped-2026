import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { ADSENSE_CLIENT } from '@/lib/ads';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'UPI Wrapped 2026 — Your Year in UPI, 100% Offline',
  description:
    'Turn your 2026 PhonePe, Paytm, and Google Pay statements into viral Spotify-Wrapped-style story cards. 100% client-side in your browser.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'UPI Wrapped 2026',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#141416',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsenseClient = ADSENSE_CLIENT;

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`}>
      <body className="min-h-screen bg-[#141416] font-sans text-[#F5F5F2] antialiased selection:bg-[#FF6B5B]/30 selection:text-white">
        {adsenseClient && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <div className="pointer-events-none fixed inset-0 z-50 bg-grain opacity-70" aria-hidden="true" />
        <div className="relative z-10 min-h-screen overflow-x-hidden">{children}</div>
      </body>
    </html>
  );
}
