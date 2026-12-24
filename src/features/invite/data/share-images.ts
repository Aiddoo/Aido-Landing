import type { Localized } from '@/i18n/config';

// 출시된 앱이 카카오톡 초대 메시지에 한국어 이미지의 주소와 크기를 적어 보낸다. 둘 다 바꾸지 않는다.
export const shareImageSize = { width: 1600, height: 800 } as const;

export const shareImageFiles: Localized<string> = {
  ko: 'invite-share.png',
  en: 'invite-share-en.png',
};
