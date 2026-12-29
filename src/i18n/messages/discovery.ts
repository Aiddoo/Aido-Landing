import type { Localized } from '../config';

interface DiscoveryMessages {
  language: string;
  pages: string;
  policies: string;
  version: string;
  links: string;
  contact: string;
  title: string;
  app: string;
  features: string;
  free: string;
  premium: string;
  devices: string;
  languages: string;
  languageList: string;
  maker: string;
  data: string;
}

export const discoveryMessages: Localized<DiscoveryMessages> = {
  ko: {
    language: '한국어',
    pages: '주요 페이지',
    policies: '약관과 정책',
    version: '최신 앱 버전',
    links: '공식 링크 모음',
    contact: '문의',
    title: '한눈에 보는 사실',
    app: '하는 일',
    features: '기능 안내',
    free: '무료 한도',
    premium: '프리미엄 한도',
    devices: '지원 기기',
    languages: '앱 언어',
    languageList: '한국어, 영어',
    maker: '만든 곳',
    data: '데이터와 AI',
  },
  en: {
    language: 'English',
    pages: 'Main pages',
    policies: 'Policies',
    version: 'Latest app version',
    links: 'All official links',
    contact: 'Contact',
    title: 'Facts at a glance',
    app: 'What it does',
    features: 'Feature guides',
    free: 'Free limits',
    premium: 'Premium limits',
    devices: 'Devices',
    languages: 'App languages',
    languageList: 'English, Korean',
    maker: 'Made by',
    data: 'Data and AI',
  },
};
