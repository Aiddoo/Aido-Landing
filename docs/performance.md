# 성능 기록

페이지가 받는 자원을 바꾸거나 성능을 다시 잴 때 참고합니다.

## 지키는 것

- **브라우저에 보내는 데이터**를 줄입니다. 화면 목록과 본문은 서버에서 읽습니다. 주소만 필요한 코드는 `feature-guide-routes.ts`와 `release-highlight-paths.ts`를 사용합니다. 앱 화면은 `getScreenSource()`로 해당 이미지의 후보만 전달합니다.
- **모바일 기본 메뉴**는 첫 HTML에서 바로 열립니다. 시트와 화면 모드 메뉴는 처음 열 때, 영상은 화면 근처에 왔을 때 받습니다.
- **글꼴**은 페이지에 필요한 글자가 든 조각만 받습니다. 문구를 크게 바꾸면 [폰트 안내](../public/fonts/README.md)대로 사용 글자를 다시 기록합니다.
- **이미지**는 크기나 기기 비율을 지정해 로드 중 자리를 유지합니다. 첫 화면의 대표 캡처와 초대 프로필은 미리 받고 나머지 WebP는 지연 로딩합니다.
- **배경 무늬**도 LCP 후보가 됩니다. 홈과 초대 카드의 크레용 무늬는 `CrayonPreload`로 CSS 해석 전에 요청합니다. [모눈 배경](../src/components/sketch/assets/grid.css)은 밝은 테마와 어두운 테마의 SVG를 스타일시트에 담아 배경만 뒤늦게 나타나는 일을 막습니다.
- [다른 페이지를 미리 받는 동작](https://nextjs.org/docs/app/guides/prefetching)은 링크별로 결정합니다. 동의 카드의 개인정보처리방침, 언어 전환, 초대 머리글의 홈, 보상 약관과 푸터 링크에는 `prefetch={false}`를 지정합니다.

## 2026-12-29 모바일 첫 입력과 초대 화면

스크립트를 받기 전에도 기본 메뉴를 열 수 있습니다. [첫 방문 검사](../tests/browser/resilience.spec.ts)는 버튼이 활성화되기를 기다리지 않고 메뉴 위치를 터치합니다. 느린 모바일 조건에서 첫 터치로 메뉴가 열린 횟수는 수정 전 5회 중 0회, 수정 후 5회 중 5회였습니다.

[초대 페이지](../src/app/%5Blocale%5D/%28dynamic%29/invite/%5BinviteCode%5D/page.tsx)는 서버가 확인한 인사말과 설치 링크를 함께 보냅니다. 스크립트를 꺼도 결과를 읽을 수 있고, 모바일에서 처음 받은 JavaScript는 236.2KiB에서 193.0KiB로 줄었습니다. API가 느리면 첫 콘텐츠 표시(FCP)도 늦어집니다.

| 모의 API 추가 지연 | 기기 | FCP 전후 (ms) | LCP 전후 (ms) |
|---|---|---:|---:|
| 없음 | 모바일 | 1,160 → 1,156 | 2,752 → 1,156 |
| 없음 | 데스크톱 | 268 → 276 | 472 → 276 |
| 1.2초 | 모바일 | 1,096 → 2,084 | 2,576 → 2,204 |
| 1.2초 | 데스크톱 | 264 → 1,444 | 440 → 1,444 |

1.2초를 더한 데스크톱에서 수정 전 5회 모두 로딩 카드가 최대 콘텐츠(LCP)로 기록됐습니다. 수정 후에는 친구 정보가 있는 카드였습니다. LCP만으로 친구 이름이 보인 시간을 비교할 수 없습니다.

로컬 프로덕션 빌드 `e75ed47`과 `ecf6693`을 Chromium 161에서 번갈아 열었습니다. 조건별로 캐시를 비운 첫 방문 5회의 중앙값입니다. 초대 API와 분석 스크립트는 모의 응답을 썼습니다. 모바일은 390×844, DPR 3, 1.6Mbps, 왕복 150ms, CPU 4배 감속입니다. 데스크톱은 1440×920, DPR 1, 20Mbps, 왕복 20ms입니다. 같은 맥의 다른 작업에 따라 수치가 달라질 수 있습니다. 운영 방문자나 아래 Lighthouse 기록과 직접 비교하지 않습니다.

## 2026-12-25 스케치 리디자인 측정 기록

아래 수치는 당시의 빌드와 측정 환경에서 얻은 값입니다. 현재 버전의 성능이나 운영 사이트의 실사용 지표로 인용하지 않습니다.

변경 전(`f0737d5`)과 변경 후를 같은 맥에서 같은 조건으로 빌드해 잰 Lighthouse 13.5 모바일 3회 중앙값입니다. 분석을 켠 Production 빌드의 첫 방문이고, 초대는 가짜 API로 정상 코드를 연 화면입니다.

| 경로 | 성능 | FCP (초) | LCP (초) | CLS | 전체 KiB | JavaScript KiB |
|---|---:|---:|---:|---:|---:|---:|
| /ko | 78 → 83 | 1.80 → 1.50 | 5.69 → 4.73 | 0 → 0 | 753 → 605 | 271 → 226 |
| /en | 79 → 84 | 1.50 → 1.35 | 5.53 → 4.51 | 0 → 0 | 720 → 561 | 271 → 226 |
| /ko/features/friend-invite | 76 → 79 | 2.55 → 2.10 | 5.49 → 5.11 | 0 → 0 | 749 → 670 | 272 → 236 |
| /i/{코드} (ko) | 73 → 80 | 2.86 → 2.10 | 6.09 → 4.96 | 0 → 0 | 762 → 617 | 311 → 264 |

접근성은 모두 100, SEO는 92 → 100입니다(초대는 `noindex`라 58 → 66). 권장사항 96은 로컬에 없는 `/_vercel/insights/script.js`의 404 때문입니다.

- 공통 자바스크립트 약 45KiB는 앱 화면 주소 목록과 패치노트 본문이 브라우저 번들에 들어가 있던 것을 서버로 옮겨 줄였습니다.
- LCP는 느린 모바일 실험 조건에서 아직 2.5초를 넘습니다. 원인을 확인하려면 LCP 요소와 요청별 타이밍을 함께 봅니다.
- 로컬 실험실 값이며 TBT는 INP가 아닙니다. 실제 방문자의 Core Web Vitals는 Search Console에서 확인합니다. 이전 기록은 측정 환경이 달라 위 숫자와 비교하지 않습니다(이 파일의 Git 기록).

## 다시 재기

비교할 커밋을 각각 빌드해 다른 포트로 띄우고, 하나의 브라우저로 번갈아 3회 이상 재서 중앙값을 비교합니다. 다른 무거운 작업이 없을 때 재고, 잘 나온 한 번만 고르지 않습니다.

```bash
pnpm build:production
VERCEL_ENV=production VERCEL=1 NEXT_PUBLIC_GA_MEASUREMENT_ID=G-TEST123 \
  NODE_OPTIONS='--import ./tests/browser/support/mock-invite-api.ts' pnpm start --port 3217 &
pnpm dlx lighthouse@13.5.0 http://localhost:3217/ko \
  --chrome-flags="--headless" \
  --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output-path=/tmp/aido-ko.json
```

Core Web Vitals의 정의는 [Google 공식 문서](https://developers.google.com/search/docs/appearance/core-web-vitals)를 기준으로 합니다.
