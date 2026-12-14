import Link from 'next/link';
import type { ComponentProps } from 'react';
import { localePath, type Locale } from '@/lib/i18n';

type Props = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: string;
  locale?: Locale;
};

export function LocaleLink({ href, locale = 'id', ...props }: Props) {
  return <Link href={localePath(href, locale)} {...props} />;
}
