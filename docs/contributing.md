# 기여와 배포

## 작업 범위

- 구현에는 코드·문서·관련 검증을 포함합니다. 작업 중에는 바꾼 부분을 검사하고 머지 전에는 로컬에서 `pnpm check`를 한 번 실행합니다.
- PR에는 최종 동작, 선택 이유, 검사 결과와 남은 한계를 적습니다. 성능은 측정 조건과 근거를 함께 씁니다. PR 생성·머지·외부 게시와 운영 수집 요청은 요청한 범위에 맞춰 진행합니다.
- [Aido Landing 보드](https://github.com/orgs/Aiddoo/projects/1)에 Issue와 PR을 연결하고 실제 담당자를 지정합니다. Issue에는 문제와 완료 조건을 적고 Feature, Bug, Task 중 알맞은 유형을 선택합니다. 관련 PR에서 Closes로 연결합니다.
- 보드 상태는 Todo → In Progress → Done 순서입니다. 장애·배포 차단은 P1, 일반 개선은 P2, 문서·기록 정비는 P3입니다. 저장소의 `type: bug`, `type: refactor` 같은 작업 유형과 `area: invite`, `area: seo` 같은 변경 영역에서 필요한 라벨만 고릅니다.

## 검사 명령

| 변경 | 명령 |
|---|---|
| 코드 형식·타입 | `pnpm lint`, `pnpm typecheck` |
| 도메인·문구·이미지·폰트 | `pnpm test <파일 또는 폴더>` |
| 렌더링·SEO·메타데이터 | `pnpm build:production` 후 `pnpm test:build` |
| 상호작용·초대·분석·레이아웃 | 같은 빌드로 `pnpm test:browser` |
| 머지 전 전체 | `pnpm check` |

[package.json](../package.json)의 `check`가 의존성 감사, lint와 서식, 경로 타입과 TypeScript, 단위 테스트, 프로덕션용 빌드, HTML과 브라우저 검사 순서로 실행합니다. 브라우저 검사는 3217 포트를 사용합니다. 처음 한 번 `pnpm exec playwright install chromium`으로 설치합니다.

`build:production`은 색인과 분석을 켜고 가짜 측정 ID `G-TEST123`을 씁니다. [Playwright 설정](../playwright.config.ts)은 모의 초대 API로 Next.js를 시작합니다. 브라우저 테스트는 Google과 Vercel 스크립트도 대체합니다. 한영 화면, 모바일, 키보드 동작과 동작 줄이기 설정을 함께 확인합니다.

### 자산과 운영 도구

| 명령 | 결과 |
|---|---|
| `pnpm images:generate` | `public/responsive/`의 크기별 WebP와 목록·해시 갱신 |
| `pnpm videos:generate -- <원본 폴더>` | ffmpeg로 WebM·MP4·포스터 생성 |
| `pnpm fonts:usage`, `pnpm fonts:generate` | [글자 사용량과 분할 폰트](../public/fonts/README.md) 갱신 |
| `pnpm indexnow:submit -- YYYY-MM-DD` | **운영 요청**. 배포 뒤 네이버에 바뀐 주소를 전송합니다. [검색 운영](analytics.md#배포-뒤-검색-수집-요청)을 따릅니다. |

생성 도구와 운영 명령은 `scripts/`, 기능별 검사는 해당 코드 옆, 빌드 및 브라우저 검사는 `tests/`에 둡니다. 기본 UI 추가는 [컴포넌트 규칙](frontend-architecture.md#컴포넌트-규칙)을 따릅니다.

## 보안과 의존성

- [Node 버전](../.node-version), [패키지 버전](../package.json), [잠금 파일](../pnpm-lock.yaml)을 함께 확인합니다. 안정판·공식 보안 권고·peer 범위를 대조하고 필요한 수정 버전을 고정합니다. 감사는 검사 시점에 공개된 권고를 대상으로 합니다. 공개 전 주의가 필요한 보안 공지는 별도 P1 이슈로 추적합니다.
- [Dependabot](../.github/dependabot.yml)이 npm과 Actions 변경을 주 단위로 제안합니다. 자동 머지는 사용하지 않습니다. 보안 업데이트도 로컬 검사와 리뷰를 거칩니다. Next.js 번들러는 `next build --webpack`을 사용합니다. 변경 시 렌더링과 브라우저 자원, 성능을 검증합니다.
- 실제 환경 파일, Vercel 설정, 개인키, 브라우저 인증 상태와 검사 산출물은 [제외 목록](../.gitignore)에 둡니다. [.env.example](../.env.example)에는 키 이름과 공개 가능한 기본값만 둡니다. `NEXT_PUBLIC_*`와 Client Props는 공개될 수 있습니다. 커밋 전에는 스테이징한 파일과 이력을 값이 가려진 상태로 검사하고 보고서는 저장소 밖에 둡니다. 노출 시 실제 값을 로그나 PR에 붙이지 말고 먼저 폐기·교체합니다.
- [보안 헤더](../next.config.ts)는 외부 스크립트와 API 출처, 프레임, 카메라·마이크·위치 권한을 제한합니다. 일반 페이지의 리퍼러 정책은 `strict-origin-when-cross-origin`이고 [초대](rendering-seo.md#친구-초대-링크)는 `no-referrer`입니다. 새 외부 출처가 필요하면 CSP의 해당 지시자와 로컬 빌드의 콘솔을 확인합니다.
- 공개 페이지의 정적 생성을 유지하기 위해 [Next.js CSP 지침](https://nextjs.org/docs/app/guides/content-security-policy)의 nonce 없는 구성을 사용합니다. 부트스트랩과 테마를 위해 인라인 스크립트를 허용하므로 삽입하는 JSON-LD의 `<`를 이스케이프합니다. 사용자 입력이나 API 본문을 HTML로 직접 삽입하지 않습니다. 개발 전용 `unsafe-eval`을 운영에 켜지 않습니다.
- [수동 CI](../.github/workflows/ci.yml)는 `workflow_dispatch`로만 실행합니다. 공식 Action의 최종 커밋 SHA, `contents: read`, `persist-credentials: false`를 유지하고 운영 비밀을 주입하지 않습니다. [GitHub 보안 지침](https://docs.github.com/en/actions/reference/security/secure-use)을 따릅니다.

## 배포

로컬 검사 성공을 PR에 기록합니다. [Vercel Git 연동](../vercel.json)은 `main`의 Production 빌드만 실행합니다. `ignoreCommand`가 0으로 끝나면 건너뛰고 1이면 빌드합니다. Preview와 `docs/`·`.github/`·지정된 루트 문서만 변경한 커밋은 건너뜁니다. 수동 `vercel --prod`는 사용하지 않습니다.

머지 이후 배포 상태를 별도로 확인합니다. 배포됐다면 공개 주소의 핵심 동작과 메타데이터를 대조합니다. 대기·실패·미확인 상태는 구분해 기록합니다.
