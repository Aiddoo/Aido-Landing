import type { Metadata } from 'next';

import { LegalPage } from '@/features/legal/pages/legal-page';
import { getMessages } from '@/i18n/messages';
import { resolveLocale } from '@/i18n/resolve-locale';
import { buildPageMetadata } from '@/lib/page-metadata';

type Props = PageProps<'/[locale]/account-deletion'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const { title, description } = getMessages(locale).legal.documents['account-deletion'];
  return buildPageMetadata({ locale, title, description, path: '/account-deletion' });
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  return <LegalPage locale={locale} document="account-deletion" />;
}
