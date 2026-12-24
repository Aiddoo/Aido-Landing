import { redirect } from 'next/navigation';

import { getRequestLocale } from '@/i18n/request-locale.server';

export default async function RootRedirectPage() {
  const locale = await getRequestLocale();
  redirect(`/${locale}`);
}
