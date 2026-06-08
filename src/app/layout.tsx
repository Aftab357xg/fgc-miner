'use client';

import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { TonConnectUIProvider } from '@tonconnect/ui-react';
import { useEffect, useState } from 'react';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [manifestUrl, setManifestUrl] = useState<string>('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const origin = window.location.origin;
      // Add a timestamp as a query parameter for cache busting in Telegram Mini App
      const version = Date.now();
      const url = `${origin}/tonconnect-manifest.json?v=${version}`;
      console.log('TON Connect Manifest URL (Cache Busted):', url);
      setManifestUrl(url);
    }
  }, []);

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
        
        {/* Cache-busting meta tags for Telegram Mini App */}
        <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
        <meta http-equiv="Pragma" content="no-cache" />
        <meta http-equiv="Expires" content="0" />
      </head>
      <body className="font-body antialiased bg-background text-foreground overflow-hidden h-screen flex flex-col no-scrollbar">
        {manifestUrl ? (
          <TonConnectUIProvider manifestUrl={manifestUrl}>
            <FirebaseClientProvider>
              <main className="flex-1 relative overflow-y-auto no-scrollbar">
                {children}
              </main>
              <Toaster />
            </FirebaseClientProvider>
          </TonConnectUIProvider>
        ) : (
          <div className="flex items-center justify-center h-screen bg-background">
            <div className="flex flex-col items-center gap-4">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Initializing Forge Network...</p>
            </div>
          </div>
        )}
      </body>
    </html>
  );
}
