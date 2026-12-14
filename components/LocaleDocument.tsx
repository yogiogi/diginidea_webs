'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { localeFromPath } from '@/lib/i18n';

export function LocaleDocument({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const locale = localeFromPath(pathname ?? '/');
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return <div lang={locale}>{children}</div>;
}
