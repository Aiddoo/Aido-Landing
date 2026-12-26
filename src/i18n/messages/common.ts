import type { Localized } from '../config';

export type CommonMessages = {
  meta: {
    title: string;
    description: string;
    openGraphTitle: string;
    openGraphDescription: string;
    ogBadge: string;
  };
  nav: {
    label: string;
    features: string;
    compare: string;
    invite: string;
    download: string;
    patchNotes: string;
    open: string;
    close: string;
    menuTitle: string;
    guidesTitle: string;
  };
  languageSwitcher: {
    ko: string;
    en: string;
    navLabel: string;
  };
  theme: {
    label: string;
    toggle: string;
    light: string;
    dark: string;
    system: string;
  };
  accessibility: {
    skip: string;
    home: string;
    breadcrumb: string;
  };
  footer: {
    copyright: string;
    serviceTitle: string;
    policyTitle: string;
    linkHubTitle: string;
    linkHubLabel: string;
    businessLabel: string;
    companyLabel: string;
    companyValue: string;
    representativeLabel: string;
    representativeValue: string;
    businessNumberLabel: string;
    businessNumberValue: string;
    ecommerceLabel: string;
    ecommerceValue: string;
    hostingLabel: string;
    hostingValue: string;
    inquiryLabel: string;
    inquiryValue: string;
    termsLabel: string;
    privacyLabel: string;
    accountDeletionLabel: string;
    instagramLabel: string;
    youtubeLabel: string;
    externalLinkLabel: string;
  };
  cta: {
    titleLineOne: string;
    titleLineTwo: string;
    closingNote: string;
  };
  storeButtons: {
    ariaLabel: string;
    appStoreLabel: string;
    playStoreLabel: string;
    newTabLabel: string;
  };
  media: { play: string; pause: string };
  /** 비교표에서 체크로 강조할 값과 흐리게 보여 줄 값 */
  comparisonValues: { supported: readonly string[]; missing: readonly string[] };
  analyticsConsent: {
    title: string;
    description: string;
    accept: string;
    reject: string;
    privacy: string;
    settings: string;
    storageError: string;
    privacySignal: string;
    close: string;
  };
};

export const commonMessages: Localized<CommonMessages> = {
  ko: {
    meta: {
      title: '아이두(Aido) | 친구와 함께 쓰는 AI 할\u00a0일 관리 앱',
      description:
        '아이두는 말이나 메모를 할\u00a0일로 정리하는 AI 플래너예요. 주간·월간 캘린더에서 일정을 확인하고 원하는 일만 친구와 공유하세요. App\u00a0Store와 Google\u00a0Play에서 무료로 받아 보세요.',
      openGraphTitle: '아이두 | 혼자 하면 미루고, 같이 하면 끝내요',
      openGraphDescription:
        '말하면 AI가 할\u00a0일로 정리하고, 친구가 콕 찔러 응원해요. 친구를 초대하면 발자국이\u00a0찍혀요.',
      ogBadge: 'iPhone · Android 무료',
    },
    nav: {
      label: '주요 메뉴',
      features: '기능 소개',
      compare: '앱 비교',
      invite: '친구 초대',
      download: '앱 다운로드',
      patchNotes: '패치노트',
      open: '메뉴 열기',
      close: '메뉴 닫기',
      menuTitle: '메뉴',
      guidesTitle: '기능 가이드',
    },
    languageSwitcher: {
      ko: '한국어',
      en: 'English',
      navLabel: '언어 선택',
    },
    theme: {
      label: '화면 모드',
      toggle: '화면 모드 바꾸기',
      light: '밝게',
      dark: '어둡게',
      system: '기기 설정대로',
    },
    accessibility: {
      skip: '본문으로 바로 가기',
      home: '홈',
      breadcrumb: '현재 위치',
    },
    footer: {
      copyright: '© 2026 Aido. All rights reserved.',
      serviceTitle: '서비스',
      policyTitle: '정책·도움말',
      linkHubTitle: '링크 모음',
      linkHubLabel: '공식 링크 모음',
      businessLabel: '사업자 정보',
      companyLabel: '상호',
      companyValue: '레드밴드',
      representativeLabel: '대표',
      representativeValue: '김용민',
      businessNumberLabel: '사업자 번호',
      businessNumberValue: '309-08-95749',
      ecommerceLabel: '통신판매업 신고번호',
      ecommerceValue: '2026-서울강동-0281',
      hostingLabel: '호스팅사업자',
      hostingValue: 'Vercel Inc.',
      inquiryLabel: '고객 문의',
      inquiryValue: 'matthew@redband.co.kr',
      termsLabel: '이용약관',
      privacyLabel: '개인정보처리방침',
      accountDeletionLabel: '계정 삭제',
      instagramLabel: '인스타그램',
      youtubeLabel: '유튜브',
      externalLinkLabel: '새 창에서 열려요',
    },
    cta: {
      titleLineOne: '오늘 하나부터,',
      titleLineTwo: '친구와 함께 시작해요',
      closingNote: '무료로 시작해요. 일부 기능은 프리미엄 구독이\u00a0필요해요.',
    },
    storeButtons: {
      ariaLabel: '앱 다운로드 링크',
      appStoreLabel: 'App Store',
      playStoreLabel: 'Google Play',
      newTabLabel: '새 창에서 열려요',
    },
    media: { play: '영상 재생', pause: '영상 일시정지' },
    comparisonValues: { supported: ['지원', '제공'], missing: ['확인 안 됨', '없음'] },
    analyticsConsent: {
      title: '방문 통계 쿠키',
      description:
        '더 나은 아이두를 위해 방문 통계를 써요. 허용하면 Google\u00a0Analytics 쿠키로 재방문을\u00a0구분해요.',
      accept: '허용',
      reject: '거부',
      privacy: '개인정보처리방침',
      settings: '쿠키 설정',
      storageError: '선택을 저장하지 못했어요. 쿠키는 쓰지 않아요.',
      privacySignal: '브라우저의 추적 거부 설정을 따라 쿠키를 쓰지\u00a0않아요.',
      close: '닫기',
    },
  },
  en: {
    meta: {
      title: 'Aido | AI To-Do List App with Calendar and Task Sharing',
      description:
        'Aido turns speech and notes into tasks. Plan your week on a calendar and share selected tasks with friends. Download free on the App Store or Google Play.',
      openGraphTitle: 'Aido | Put it off alone. Get it done together.',
      openGraphDescription:
        'Say it and AI turns it into a to-do. Friends nudge you along. Invite a friend and collect paw\u00a0prints.',
      ogBadge: 'Free on iPhone & Android',
    },
    nav: {
      label: 'Main navigation',
      features: 'Features',
      compare: 'Compare apps',
      invite: 'Invite friends',
      download: 'Get the app',
      patchNotes: 'Patch notes',
      open: 'Open menu',
      close: 'Close menu',
      menuTitle: 'Menu',
      guidesTitle: 'Guides',
    },
    languageSwitcher: {
      ko: '한국어',
      en: 'English',
      navLabel: 'Language selection',
    },
    theme: {
      label: 'Appearance',
      toggle: 'Change appearance',
      light: 'Light',
      dark: 'Dark',
      system: 'Match device',
    },
    accessibility: {
      skip: 'Skip to content',
      home: 'Home',
      breadcrumb: 'Breadcrumb',
    },
    footer: {
      copyright: '© 2026 Aido. All rights reserved.',
      serviceTitle: 'Aido',
      policyTitle: 'Policies & help',
      linkHubTitle: 'Links',
      linkHubLabel: 'All official links',
      businessLabel: 'Business information',
      companyLabel: 'Company',
      companyValue: 'RedBand',
      representativeLabel: 'Representative',
      representativeValue: 'Yongmin Kim',
      businessNumberLabel: 'Business Registration No.',
      businessNumberValue: '309-08-95749',
      ecommerceLabel: 'E-commerce Registration No.',
      ecommerceValue: '2026-Seoul-Gangdong-0281',
      hostingLabel: 'Hosting Provider',
      hostingValue: 'Vercel Inc.',
      inquiryLabel: 'Customer Inquiry',
      inquiryValue: 'matthew@redband.co.kr',
      termsLabel: 'Terms of Service',
      privacyLabel: 'Privacy Policy',
      accountDeletionLabel: 'Account deletion',
      instagramLabel: 'Instagram',
      youtubeLabel: 'YouTube',
      externalLinkLabel: 'Opens in a new tab',
    },
    cta: {
      titleLineOne: 'One small step.',
      titleLineTwo: 'Start with a friend.',
      closingNote: 'Start free. Some features require\u00a0Premium.',
    },
    storeButtons: {
      ariaLabel: 'App download links',
      appStoreLabel: 'App Store',
      playStoreLabel: 'Google Play',
      newTabLabel: 'Opens in a new tab',
    },
    media: { play: 'Play video', pause: 'Pause video' },
    comparisonValues: { supported: ['Yes', 'Included'], missing: ['Not found', 'No'] },
    analyticsConsent: {
      title: 'Visit stats cookies',
      description:
        'We use visit stats to make Aido better. If you allow it, Google\u00a0Analytics uses cookies to recognize return\u00a0visits.',
      accept: 'Allow',
      reject: 'Decline',
      privacy: 'Privacy policy',
      settings: 'Cookie settings',
      storageError: 'We couldn’t save your choice, so cookies stay\u00a0off.',
      privacySignal:
        'We’re following your browser’s do-not-track setting, so cookies stay\u00a0off.',
      close: 'Close',
    },
  },
};
