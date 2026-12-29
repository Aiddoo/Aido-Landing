import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

import { Grid, HStack, ReadableContent, VStack } from '@/components/ui/layout';
import { getAnalyticsConfig } from '@/features/analytics/apis/analytics-config.server';
import { AnalyticsSettingsButton } from '@/features/analytics/components/analytics-settings-button';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { localizedPath } from '@/lib/public-routes';
import { INSTAGRAM_URL, LINK_HUB_URL, YOUTUBE_URL } from '@/lib/seo';

const linkClass = 'inline-flex min-h-10 items-center text-label underline-offset-4 hover:underline';

export interface SiteFooterProps {
  locale: Locale;
  /** 링크 위에 놓는 내려받기 안내. 초대 화면은 코드가 담긴 자기 스토어 버튼이 있어 비운다. */
  children?: ReactNode;
}

export function SiteFooter({ locale, children }: SiteFooterProps) {
  const { analyticsConsent, footer, nav } = getMessages(locale);
  const hasCookieConsent = getAnalyticsConfig().providers.some((provider) => provider.id === 'ga4');
  return (
    <footer
      lang={locale}
      data-slot="site-footer"
      className="torn-top mt-[calc(var(--spacing-section)+1.75rem)] bg-footer crayon-texture"
    >
      <ReadableContent render={<VStack gap={10} />} className="pt-12 pb-9 sm:pt-15">
        {children}
        <Grid className="relative grid-cols-2 gap-8 pt-8 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:rounded-full before:bg-current before:opacity-70 md:grid-cols-3">
          <FooterNav aria-label={footer.serviceTitle}>
            <FooterPageLink href={localizedPath(locale, '/features')}>
              {nav.features}
            </FooterPageLink>
            <FooterPageLink href={localizedPath(locale, '/features/friend-invite')}>
              {nav.invite}
            </FooterPageLink>
            <FooterPageLink href={localizedPath(locale, '/compare')}>{nav.compare}</FooterPageLink>
            <FooterPageLink href={localizedPath(locale, '/patch-notes')}>
              {nav.patchNotes}
            </FooterPageLink>
          </FooterNav>
          <FooterNav aria-label={footer.policyTitle}>
            <FooterPageLink href={localizedPath(locale, '/terms')}>
              {footer.termsLabel}
            </FooterPageLink>
            <FooterPageLink href={localizedPath(locale, '/privacy')}>
              {footer.privacyLabel}
            </FooterPageLink>
            <FooterPageLink href={localizedPath(locale, '/account-deletion')}>
              {footer.accountDeletionLabel}
            </FooterPageLink>
            {hasCookieConsent && (
              <li>
                <AnalyticsSettingsButton
                  variant="link"
                  size="inline"
                  className="min-h-10 font-normal"
                >
                  {analyticsConsent.settings}
                </AnalyticsSettingsButton>
              </li>
            )}
            <li>
              <a href={`mailto:${footer.inquiryValue}`} className={linkClass}>
                {footer.inquiryLabel}
              </a>
            </li>
          </FooterNav>
          <FooterNav aria-label={footer.linkHubTitle}>
            <li>
              <ExternalLink href={YOUTUBE_URL} newTabLabel={footer.externalLinkLabel}>
                {footer.youtubeLabel}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={INSTAGRAM_URL} newTabLabel={footer.externalLinkLabel}>
                {footer.instagramLabel}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={LINK_HUB_URL} newTabLabel={footer.externalLinkLabel}>
                {footer.linkHubLabel}
              </ExternalLink>
            </li>
          </FooterNav>
        </Grid>
        <VStack gap={2} className="text-micro">
          <HStack
            render={<address aria-label={footer.businessLabel} />}
            wrap="wrap"
            className="gap-x-4 gap-y-1 not-italic"
          >
            <span>
              {footer.companyLabel} {footer.companyValue}
            </span>
            <span>
              {footer.representativeLabel} {footer.representativeValue}
            </span>
            <span>
              {footer.businessNumberLabel} {footer.businessNumberValue}
            </span>
            <span>
              {footer.ecommerceLabel} {footer.ecommerceValue}
            </span>
            <span>
              {footer.hostingLabel} {footer.hostingValue}
            </span>
            <span>
              {footer.inquiryLabel} {footer.inquiryValue}
            </span>
          </HStack>
          <p>{footer.copyright}</p>
        </VStack>
      </ReadableContent>
    </footer>
  );
}

function FooterNav({ children, ...props }: ComponentProps<'nav'> & { 'aria-label': string }) {
  return (
    <nav {...props}>
      <p aria-hidden="true" className="mb-1 font-bold">
        {props['aria-label']}
      </p>
      <ul>{children}</ul>
    </nav>
  );
}

interface FooterPageLinkProps {
  href: ReturnType<typeof localizedPath>;
  children: string;
}

function FooterPageLink({ href, children }: FooterPageLinkProps) {
  return (
    <li>
      <Link href={href} prefetch={false} className={linkClass}>
        {children}
      </Link>
    </li>
  );
}

function ExternalLink({
  newTabLabel,
  children,
  ...props
}: ComponentProps<'a'> & { newTabLabel: string }) {
  return (
    <a target="_blank" rel="noopener noreferrer" className={linkClass} {...props}>
      {children}
      <span className="sr-only">({newTabLabel})</span>
    </a>
  );
}
