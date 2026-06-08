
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
  const [manifestUrl, setManifestUrl] = useState('');

  useEffect(() => {
    // Dynamically set manifest URL based on the current origin to help with local development
    // and mobile wallet deep linking which requires an absolute URL.
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    setManifestUrl(`${origin}/tonconnect-manifest.json`);
  }, []);

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground overflow-hidden h-screen flex flex-col no-scrollbar">
        {manifestUrl && (
          <TonConnectUIProvider manifestUrl={manifestUrl}>
            <FirebaseClientProvider>
              <main className="flex-1 relative overflow-y-auto no-scrollbar">
                {children}
              </main>
              <Toaster />
            </FirebaseClientProvider>
          </TonConnectUIProvider>
        )}
      </body>
    </html>
  );
}
