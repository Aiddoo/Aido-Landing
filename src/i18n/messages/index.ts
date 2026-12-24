import type { Locale } from '../config';
import { type CommonMessages, commonMessages } from './common.ts';
import { type CompareMessages, compareMessages } from './compare.ts';
import { type FeatureGuidesMessages, featureGuidesMessages } from './feature-guides.ts';
import { type FeaturesMessages, featuresMessages } from './features.ts';
import { type HomeMessages, homeMessages } from './home.ts';
import { type InviteMessages, inviteMessages } from './invite.ts';
import { type LegalMessages, legalMessages } from './legal.ts';
import { type UpdatesMessages, updatesMessages } from './updates.ts';

export type MessageCatalog = CommonMessages &
  HomeMessages &
  FeaturesMessages &
  FeatureGuidesMessages &
  CompareMessages &
  UpdatesMessages &
  InviteMessages &
  LegalMessages;

function mergeCatalog(locale: Locale): MessageCatalog {
  return {
    ...commonMessages[locale],
    ...homeMessages[locale],
    ...featuresMessages[locale],
    ...featureGuidesMessages[locale],
    ...compareMessages[locale],
    ...updatesMessages[locale],
    ...inviteMessages[locale],
    ...legalMessages[locale],
  };
}

const catalogs: Record<Locale, MessageCatalog> = {
  ko: mergeCatalog('ko'),
  en: mergeCatalog('en'),
};

export function getMessages(locale: Locale): MessageCatalog {
  return catalogs[locale];
}
