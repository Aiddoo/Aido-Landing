# Aido 랜딩 페이지

AI 투두 플래너 앱 **아이두(Aido)** 의 공식 랜딩 페이지입니다.

**Live**: [aido.kr](https://aido.kr) · [App Store](https://apps.apple.com/kr/app/id6757722325) · [Google Play](https://play.google.com/store/apps/details?id=com.aido.mobile) · [Instagram](https://www.instagram.com/aiddoo_official/)

## 기술 스택

- **Next.js 16** App Router — 공개 페이지는 SSG, 초대 코드 페이지만 SSR 스트리밍, React Compiler
- **React 19** · **Tailwind CSS 4** · **Base UI** · **TanStack Query**(초대 페이지) · **Zod**
- **한/영 i18n** — `src/i18n/`, 정규 URL은 `/{ko|en}/...`
- **oxlint** · **oxfmt** · **Vitest** · **Playwright** · **pnpm**

## 시작하기

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

| 명령어 | 설명 |
|---|---|
| `pnpm dev` | 개발 서버 |
| `pnpm lint` / `pnpm lint:fix` | oxlint·oxfmt 검사 / 자동 수정 |
| `pnpm typecheck` | 라우트 타입 생성과 TypeScript 검사 |
| `pnpm test` | 규칙·문안·이미지·폰트 단위 테스트 |
| `pnpm build` / `pnpm start` | 프로덕션 빌드 / 실행 |
| `pnpm check` | 머지 전에 한 번 돌리는 전체 검사 |

빌드 결과·브라우저 검사와 이미지·영상·폰트 생성 명령은 [기여와 배포](docs/contributing.md#검사-명령)에 있습니다.

## 프로젝트 구조

```
src/
├── app/          # 라우트와 metadata. 화면은 features에서 가져온다
├── features/     # 기능별 domains · apis · queries · components · pages · data
├── components/   # 공용 UI(ui, ui/layout, sketch, layout, marketing, media, navigation…)
├── hooks/        # 공용 훅
├── i18n/         # 언어 설정과 한영 문구
├── content/      # 약관·개인정보처리방침
├── lib/          # 도메인·스토어 상수, 공개 경로
└── proxy.ts      # 언어 선택과 초대 링크 rewrite
tests/            # 자산 · 빌드 결과 · 브라우저 검사
```

폴더 경계와 컴포넌트 규칙은 [프론트엔드 아키텍처](docs/frontend-architecture.md)에 있습니다.

## 배포 & CI

- **CD**: Vercel Git 연동 — `main` 반영만 프로덕션([aido.kr](https://aido.kr))으로 빌드합니다. 비용을 아끼려고 PR·브랜치 Preview는 빌드하지 않습니다(`vercel.json` `ignoreCommand`)
- **검사**: 머지 전에 로컬에서 `pnpm check`를 돌립니다
- **CI**: GitHub Actions([`ci.yml`](.github/workflows/ci.yml))는 자동 실행하지 않고, 로컬 환경이 없을 때만 수동(`workflow_dispatch`)으로 돌립니다
- 루트 문서·`docs/`만 바뀐 main 커밋은 배포를 건너뜁니다

## 구현·운영 문서

| 작업 | 참고 문서 |
|---|---|
| 구조·Props·Server/Client 경계 | [프론트엔드 아키텍처](docs/frontend-architecture.md) |
| 성능·폰트·자원 측정 | [성능 기록](docs/performance.md) |
| 렌더링·새 페이지·SEO | [렌더링과 SEO](docs/rendering-seo.md) |
| 앱 출시·서비스 개선·스토어 문안·법적 문서 갱신 | [업데이트 기록](docs/updates.md) |
| 폰트 출처·로딩·캐시·재생성 | [폰트 안내](public/fonts/README.md) |
| GA4·Search Console·동의·이벤트 | [검색·분석 운영](docs/analytics.md) |
| 검사 명령·의존성·보안·Issue·PR·배포 | [기여와 배포](docs/contributing.md) |

## 기여 규칙

공통 제약과 작업별 문서 안내는 [AGENTS.md](AGENTS.md)에 있습니다. Codex와 Claude Code는 같은 규칙을 참조하며, 절차·배경 설명은 위의 작업별 문서에서 관리합니다.

---

© 2026 Aido · 상호 레드밴드 · 문의 [matthew@redband.co.kr](mailto:matthew@redband.co.kr)
