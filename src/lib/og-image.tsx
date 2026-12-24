import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { once } from 'es-toolkit';
import { ImageResponse } from 'next/og';
import type { CSSProperties } from 'react';
import sharp from 'sharp';

import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { balanceLines, type CharacterWidths, measureText } from './balance-lines';
import { brandNames } from './seo';

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = 'image/png';

const asset = (path: string) => join(process.cwd(), path);
const toDataUri = (type: string, data: Buffer) => `data:${type};base64,${data.toString('base64')}`;

/**
 * 초대 코드 화면도 metadata를 만들며 이 모듈을 불러오지만, 배포된 서버 함수에는 assets가 없다.
 * 그래서 그릴 때 읽는다. ImageResponse는 woff2를 읽지 못한다(docs/rendering-seo.md).
 */
const readAssets = once(() =>
  Promise.all([
    readFile(asset('assets/og/AidoHand-Bold.woff')),
    readFile(asset('assets/og/WantedSans-SemiBold.woff')),
    readFile(asset('public/logo.png')).then((data) => toDataUri('image/png', data)),
    readFile(asset('assets/og/back.png')).then((data) => toDataUri('image/png', data)),
    readFile(asset('assets/og/front.png')).then((data) => toDataUri('image/png', data)),
    readFile(asset('assets/og/phone.svg')).then((data) => toDataUri('image/svg+xml', data)),
  ]),
);

// globals.css의 라이트 모드 색
const ink = '#2f2740';
const muted = '#5a516e';
const skies = {
  blue: '#bfe2ff',
  yellow: '#ffdf85',
  pink: '#ffd0c0',
  purple: '#d3c5ff',
  mint: '#d9f3e5',
} as const;

const CARD_WIDTH = 528;
const MAX_TITLE_SIZE = 76;
const WRAPPED_TITLE_SIZE = 50;
const DESCRIPTION_SIZE = 25;
const displayWidths: CharacterWidths = { hangul: 0.8, other: 0.5 };
const bodyWidths: CharacterWidths = { hangul: 0.88, other: 0.51 };
const PHONE = { width: 272, height: 580, inset: 7 };

export interface OgImageContent {
  locale: Locale;
  sky?: keyof typeof skies;
  /** `\n`은 줄바꿈이다. */
  title: string;
  description: string;
  /** public 아래의 앱 화면 */
  screenSrc: string;
  /** 기본 그림을 이 폭에 맞춰 키우고, 비율이 다르면 위아래를 똑같이 잘라 낸다. */
  size?: { width: number; height: number };
}

/**
 * 카카오톡·X는 2:1로, Instagram과 일부 메신저는 가운데 정사각형으로 자른다.
 * 어디서나 읽히도록 글은 가운데 630px 카드에만 쓰고 바깥에는 그림만 둔다.
 */
export async function renderOgImage({
  locale,
  sky = 'blue',
  title,
  description,
  screenSrc,
  size = ogImageSize,
}: OgImageContent) {
  const [aidoHand, wantedSans, logo, back, front, phone] = await readAssets();
  const { meta } = getMessages(locale);
  const heading = layoutTitle(title);
  const layer = { position: 'absolute', left: 0, top: 0, ...ogImageSize } as const;
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div
        style={{
          ...layer,
          left: (size.width - ogImageSize.width) / 2,
          top: (size.height - ogImageSize.height) / 2,
          transform: `scale(${size.width / ogImageSize.width})`,
          display: 'flex',
          background: skies[sky],
          color: ink,
          fontFamily: 'Wanted Sans',
        }}
      >
        <img src={back} alt="" style={layer} />
        <Phone frame={phone} screen={await readScreen(screenSrc)} />
        <img src={front} alt="" style={layer} />
        <div
          style={{
            ...layer,
            left: 336,
            top: 88,
            width: CARD_WIDTH,
            height: 456,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={logo} width={56} height={56} alt="" style={{ borderRadius: 15 }} />
            <span style={{ fontFamily: 'Aido Hand', fontSize: 36 }}>{brandNames[locale]}</span>
          </div>
          <Lines
            lines={heading.lines}
            style={{ fontFamily: 'Aido Hand', fontSize: heading.fontSize, lineHeight: 1.16 }}
          />
          <Lines
            lines={balanceLines(description, CARD_WIDTH / DESCRIPTION_SIZE, bodyWidths)}
            style={{ fontSize: DESCRIPTION_SIZE, lineHeight: 1.45, color: muted }}
          />
          <span style={{ fontSize: 22 }}>{plain(meta.ogBadge)}</span>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Aido Hand', data: aidoHand, style: 'normal', weight: 700 },
        { name: 'Wanted Sans', data: wantedSans, style: 'normal', weight: 600 },
      ],
    },
  );
}

function Lines({ lines, style }: { lines: string[]; style: CSSProperties }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', ...style }}>
      {lines.map((line) => (
        <span key={line} style={{ whiteSpace: 'nowrap' }}>
          {plain(line)}
        </span>
      ))}
    </div>
  );
}

function Phone({ frame, screen }: { frame: string; screen: string }) {
  const { width, height, inset } = PHONE;
  return (
    <div
      style={{
        position: 'absolute',
        left: 62,
        top: 148,
        width,
        height,
        display: 'flex',
        transform: 'rotate(-6deg)',
      }}
    >
      <img
        src={screen}
        alt=""
        width={width - inset * 2}
        height={height - inset * 2}
        style={{ position: 'absolute', left: inset, top: inset, borderRadius: 40 }}
      />
      <img
        src={frame}
        alt=""
        width={width}
        height={height}
        style={{ position: 'absolute', left: 0, top: 0 }}
      />
    </div>
  );
}

/** resvg가 WebP를 그리지 못해 PNG로 바꾼다. */
async function readScreen(src: string) {
  const png = await sharp(asset(join('public', src)))
    .resize({
      width: PHONE.width - PHONE.inset * 2,
      height: PHONE.height - PHONE.inset * 2,
      position: 'top',
    })
    .png()
    .toBuffer();
  return toDataUri('image/png', png);
}

/** satori는 줄바꿈 없는 공백을 낱말 사이 간격으로 그리지 않는다. */
function plain(text: string) {
  return text.replaceAll('\u00a0', ' ');
}

/** 한 줄에 들어가면 카드 폭까지 키우고, 길면 두세 줄로 나눈다. */
function layoutTitle(title: string) {
  const lines = title.split('\n');
  const widest = Math.max(...lines.map((line) => measureText(line, displayWidths)));
  const oneLineSize = Math.floor(CARD_WIDTH / widest);
  if (oneLineSize >= WRAPPED_TITLE_SIZE)
    return { lines, fontSize: Math.min(MAX_TITLE_SIZE, oneLineSize) };
  return {
    lines: lines.flatMap((line) =>
      balanceLines(line, CARD_WIDTH / WRAPPED_TITLE_SIZE, displayWidths),
    ),
    fontSize: WRAPPED_TITLE_SIZE,
  };
}
