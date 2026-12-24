/** 앱의 프로필 아이콘(PROFILE_ICON_KEYS)과 키·순서가 같다. */
export const profileCatKeys = [
  'default',
  'scottish_fold',
  'orange_tabby',
  'black_cat',
  'white_cat',
  'siamese',
  'russian_blue',
  'cream_cat',
  'tuxedo_cat',
] as const;

export type ProfileCatKey = (typeof profileCatKeys)[number];

export const profileCats = {
  default: '/app-assets/cat-default.webp',
  scottish_fold: '/app-assets/cat-scottish-fold.webp',
  orange_tabby: '/app-assets/cat-orange-tabby.webp',
  black_cat: '/app-assets/cat-black.webp',
  white_cat: '/app-assets/cat-white.webp',
  siamese: '/app-assets/cat-siamese.webp',
  russian_blue: '/app-assets/cat-russian-blue.webp',
  cream_cat: '/app-assets/cat-cream.webp',
  tuxedo_cat: '/app-assets/cat-tuxedo.webp',
} as const satisfies Record<ProfileCatKey, string>;

export function isProfileCatKey(value: string): value is ProfileCatKey {
  return profileCatKeys.some((key) => key === value);
}
