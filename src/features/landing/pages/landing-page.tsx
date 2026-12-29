import { MarketingLayout } from '@/components/layout/marketing-layout';
import { FaqSection } from '@/components/marketing/faq-section';
import { WebPageData } from '@/components/seo/web-page-data';
import { releaseHighlights } from '@/features/updates/data/release-highlights';
import { ReleaseHighlightPolicy } from '@/features/updates/domains/release-highlight.model';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { CalendarSection } from '../components/calendar-section';
import { CatsSection } from '../components/cats-section';
import { DaySection } from '../components/day/day-section';
import { DevicesSection } from '../components/devices-section';
import { HeroSection } from '../components/hero-section';
import { InviteSection } from '../components/invite-section';
import { MobileApplicationData } from '../components/mobile-application-data';
import { PremiumSection } from '../components/premium-section';
import { homeUpdatedAt } from '../data/home';

/** 첫 화면과 달력 소개가 알리는 업데이트 */
const FEATURED_RELEASE_PATH =
  ReleaseHighlightPolicy.findByVersion(releaseHighlights, '2.0.0')?.path ?? '/patch-notes';

export function LandingPage({ locale }: { locale: Locale }) {
  const { faq, meta } = getMessages(locale);
  return (
    <>
      <WebPageData
        locale={locale}
        path=""
        name={meta.title}
        description={meta.description}
        dateModified={homeUpdatedAt}
      />
      <MobileApplicationData locale={locale} />
      <MarketingLayout locale={locale} path="">
        <HeroSection locale={locale} releasePath={FEATURED_RELEASE_PATH} />
        <DaySection locale={locale} />
        <CalendarSection locale={locale} releasePath={FEATURED_RELEASE_PATH} />
        <DevicesSection locale={locale} />
        <InviteSection locale={locale} />
        <CatsSection locale={locale} />
        <PremiumSection locale={locale} />
        <FaqSection id="faq" locale={locale} title={faq.title} items={faq.items} />
      </MarketingLayout>
    </>
  );
}
