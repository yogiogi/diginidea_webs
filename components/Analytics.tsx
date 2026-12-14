'use client';
import { useEffect } from 'react';
import Script from 'next/script';
import { track } from '@/lib/track';

const id = process.env.NEXT_PUBLIC_GA_ID;

// Aktif hanya jika NEXT_PUBLIC_GA_ID diisi. Mencatat setiap klik link WhatsApp.
export function Analytics() {
  useEffect(() => {
    if (!id) return;
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest('a[href^="https://wa.me/"]')) track('klik_whatsapp');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
