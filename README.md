# Aido Landing

[아이두](https://aido.kr/ko)는 말로 할 일을 적고 친구와 함께 끝내는 AI 투두 플래너입니다. 이 저장소는 한국어·영어 공식 사이트와 기능 가이드, 패치노트, 초대 링크를 제공합니다.

[English](https://aido.kr/en) · [App Store](https://apps.apple.com/kr/app/id6757722325) · [Google Play](https://play.google.com/store/apps/details?id=com.aido.mobile) · [Instagram](https://www.instagram.com/aiddoo_official/)

## 시작하기

[.node-version](.node-version)의 Node.js와 [package.json](package.json)의 `packageManager`에 지정된 pnpm을 사용합니다. 공개 문서와 개발 서버는 운영 분석 키 없이 실행됩니다.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

[한국어 홈](http://localhost:3000/ko)과 [영어 홈](http://localhost:3000/en)을 엽니다. 브라우저 검사를 처음 실행할 때는 `pnpm exec playwright install chromium`으로 Chromium을 설치합니다.

| 명령 | 확인하는 것 |
|---|---|
| `pnpm lint` | oxlint 규칙과 oxfmt 형식 |
| `pnpm typecheck` | Next.js 경로 타입과 TypeScript |
| `pnpm test src/features/invite` | 초대 기능의 규칙과 API 변환만 검사 |
| `pnpm test` | 단위 테스트와 정적 자산 |
| `pnpm build`, `pnpm start` | 배포용 빌드와 로컬 실행 |
| `pnpm check` | 의존성 감사부터 빌드 결과와 브라우저 검사까지 |

## 코드 읽기

Next.js 16 App Router와 React 19를 사용합니다. 공개 페이지는 빌드에서 만듭니다. 초대 코드 페이지만 요청마다 서버에서 조회해 결과를 첫 HTML에 담습니다. Tailwind CSS 4와 shadcn·Base UI 위에 손그림 컴포넌트를 얹었습니다.

1. [app](src/app/)에서 언어·경로와 메타데이터를 확인합니다.
2. [features](src/features/)의 `pages/`에서 섹션 순서를 읽습니다. 업무 규칙과 테스트는 `domains/`, 외부 입출력은 `apis/`에서 찾습니다.
3. [한영 문구](src/i18n/messages/), [법적 문서](src/content/legal/), [공용 UI](src/components/ui/), [손그림 요소](src/components/sketch/)를 사용합니다.

## 작업별 문서

| 작업 | 문서 |
|---|---|
| 작업 전 공통 규칙 | [AGENTS.md](AGENTS.md) |
| 폴더·Policy·테스트·서버와 클라이언트·디자인 | [프론트엔드 아키텍처](docs/frontend-architecture.md) |
| 새 페이지·초대·검색·구조화 데이터·RSS·llms.txt | [렌더링과 SEO](docs/rendering-seo.md) |
| 버전 소개·스토어 문안·약관 갱신 | [업데이트 기록](docs/updates.md) |
| 폰트 출처·로딩·라이선스·재생성 | [폰트 안내](public/fonts/README.md) |
| 측정 조건과 과거 결과 | [성능 기록](docs/performance.md) |
| GA4·Search Console·동의·이벤트 | [검색·분석 운영](docs/analytics.md) |
| 검사 명령·의존성·보안·Issue·PR·배포 | [기여와 배포](docs/contributing.md) |

배포는 Vercel Git 연동으로 `main`만 빌드합니다. PR에서 Preview와 CI를 자동 실행하지 않으므로 머지 전에 로컬 `pnpm check` 결과를 확인합니다.

© 2026 Aido · 레드밴드 · [matthew@redband.co.kr](mailto:matthew@redband.co.kr)
