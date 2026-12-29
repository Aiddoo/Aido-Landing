# 성능 기록

페이지가 받는 자원을 바꾸거나 성능을 다시 잴 때 참고합니다.

## 지키는 것

- **자바스크립트**: 목록·본문 같은 콘텐츠 데이터는 서버에만 둡니다. 주소만 필요한 브라우저 코드는 주소 목록(`feature-guide-routes.ts`, `release-highlight-paths.ts`)을, 앱 화면은 서버가 완성한 주소(`getScreenSource()`)를 씁니다. `tests/build/pages.test.ts`가 새는지 확인합니다.
- **늦게 불러오기**: 모바일 메뉴와 화면 모드 메뉴는 처음 열 때, 영상은 화면 근처에 왔을 때 받습니다.
- **글꼴**: 페이지가 그리는 글자가 든 조각만 받습니다. 문구를 크게 바꾸면 [폰트 안내](../public/fonts/README.md)대로 사용 글자를 다시 기록합니다.
- **이미지**: 첫 화면 앱 화면만 `preload`하고 나머지는 lazy입니다. 이미지 크기를 지정해 로드 중 레이아웃 이동을 줄입니다.
- **무늬**: 넓은 면에 까는 `sketch/assets/*.svg`는 LCP 후보가 됩니다. 획을 묶어 파일을 작게 둡니다.
- **미리 받기**: 동의 카드의 개인정보처리방침과 언어 전환처럼 거의 누르지 않는 링크는 `prefetch={false}`입니다.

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
