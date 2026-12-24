# 기여와 배포

Issue·PR을 관리하거나 배포를 준비할 때 참고합니다.

## GitHub 작업 관리

[Aido Landing 보드](https://github.com/orgs/Aiddoo/projects/1)에 Issue와 PR을 연결하고 실제 담당자를 지정합니다. Issue Type은 Feature / Bug / Task 중 선택하며, PR은 목적에 맞는 라벨을 사용합니다. 필요한 라벨만 조합합니다: enhancement, bug, documentation, maintenance, dependencies, design, seo.

보드 Status는 Todo / In Progress / Done입니다. Priority는 P1(장애·배포 차단), P2(일반 개선), P3(문서·기록 정비)로 정합니다. 머지된 PR과 완료 확인한 Issue는 Done으로 정리합니다.

Issue에는 사용자가 겪는 문제와 완료 조건을, PR에는 최종 변경 동작·선택 이유·검증 결과·남은 한계를 적습니다. 기존 동작을 유지한 부분과 새로 개선한 부분을 구분합니다. 성능 수치는 측정 조건과 근거를 함께 적고 측정하지 않은 효과를 단정하지 않습니다. PR의 Closes 연결로 관련 Issue를 닫습니다.

## 검증과 완료 범위

로컬 검사는 저장소 소스와 빌드 산출물을 대상으로 하며 운영 데이터를 수정하지 않습니다. 승인된 변경 범위에서 검사·오류 수정·관련 검사 재실행을 이어서 수행할 수 있습니다. 작업 중에는 변경에 맞는 검사만 실행하고, 머지 전에는 로컬 `pnpm check`로 전체 검사를 한 번 돌립니다. GitHub Actions CI는 자동으로 돌지 않습니다.

화면 상호작용을 바꾸면 해당 언어·모바일·키보드 동작도 확인합니다.

완료 범위는 요청을 따릅니다. 구현 요청은 코드·문서·관련 검증까지, PR 요청은 리뷰 가능한 PR과 로컬 `pnpm check` 결과 기록까지, 머지 요청은 로컬 `pnpm check` 성공 후 main 머지까지 이어갑니다. 머지·외부 게시가 요청되지 않았다면 임의로 수행하지 않습니다. 문구 수정처럼 작은 변경을 위해 모든 운영 문서를 읽을 필요는 없습니다.

## 배포

Vercel Git 연동을 사용하며 **main 반영(Production)만 빌드합니다.** `vercel.json`의 `ignoreCommand`가 `VERCEL_ENV`가 production이 아니면 빌드를 건너뛰어 PR·브랜치 Preview를 만들지 않고, Production에서도 루트 문서·`docs/`·`.github`만 바뀐 커밋은 건너뜁니다(종료 코드 0 = 건너뜀, 1 = 빌드). 수동 `vercel --prod`는 사용하지 않습니다. Preview URL이 없으므로 화면은 로컬 `pnpm build && pnpm start`로 확인합니다.

머지 전 로컬 `pnpm check`가 성공했는지 확인하고 결과를 PR 본문에 적습니다. 머지가 완료되어도 배포 성공과는 다르므로 배포 상태를 별도로 확인하고 실패나 대기 상태를 그대로 기록합니다. 운영 배포 후 공개 URL에서 핵심 변경과 메타데이터를 확인합니다.

## 검사 명령

| 바꾼 것 | 명령 |
|---|---|
| 코드 | `pnpm lint`(oxlint + oxfmt), `pnpm typecheck` |
| 규칙·문안·이미지·폰트 | `pnpm test` 또는 `pnpm test <파일>` |
| 렌더링·SEO·메타데이터 | `pnpm build:production && pnpm test:build` |
| 상호작용·초대·동의·레이아웃 | `pnpm build:production && pnpm test:browser` |
| 머지 전 전체 | `pnpm check` |

- `pnpm check`는 의존성 감사부터 브라우저 검사까지 위 명령을 순서대로 한 번 돌립니다. 3217 포트가 비어 있어야 하고, 처음에는 `pnpm exec playwright install chromium`으로 브라우저를 받습니다.
- `build:production`은 운영과 같은 조건(분석·색인 켬)에 가짜 측정 ID `G-TEST123`을 넣습니다. 브라우저 검사는 Google·Vercel·초대 API를 모두 흉내 내어 운영에 요청하지 않습니다.
- 규칙은 도구 설정이 원본입니다. lint는 `.oxlintrc.json`, 서식은 `.oxfmtrc.json`에서 바꿉니다.

`scripts/`에는 커밋할 파일을 만드는 도구만 둡니다. 검사는 `tests/`에 둡니다.

| 명령 | 만드는 것 |
|---|---|
| `pnpm images:generate` | `public/responsive/`의 크기별 WebP와 목록 |
| `pnpm videos:generate -- <원본 폴더>` | 앱 녹화의 WebM·MP4·포스터(ffmpeg 필요) |
| `pnpm fonts:usage` / `pnpm fonts:generate` | 페이지별 글자 기록 / 폰트 조각([폰트 안내](../public/fonts/README.md)) |
| `pnpm indexnow:submit -- <날짜>` | 배포 뒤 네이버에 바뀐 주소 알림([분석 운영](analytics.md)) |

GitHub Actions(`.github/workflows/ci.yml`)는 비용을 아끼려고 자동으로 돌리지 않습니다. 로컬 환경이 없을 때 Actions 탭에서 직접 실행하면 같은 `pnpm check`를 돌립니다.

## 의존성·보안 업데이트

로컬과 수동 CI의 Node 버전은 `.node-version`, 패키지 버전은 `package.json`/`pnpm-lock.yaml`에서 관리하고 별도의 버전 표를 중복 유지하지 않습니다. npm stable/공식 보안 공지/peer 범위를 확인한 뒤 정확한 버전을 적용하고 로컬 `pnpm check`로 검증합니다. 런타임은 Vercel이 지원하는 Node 26 major이고(`engines`·CI 같음) Node 타입도 같은 major를 유지합니다. Dependabot은 매주 npm과 GitHub Actions 업데이트를 각각 묶어 제안합니다. 감사 결과는 검사 당시의 알려진 권고에 한정됩니다. 등록 전 문제나 모든 환경의 안전성을 보장하는 결과는 아닙니다.

보안 advisory는 npm dist-tags와 공식 수정 버전을 대조해 package/lockfile → 로컬 `pnpm check` → 리뷰 → Vercel Git 배포 순서로 처리하며, 근거 없이 canary나 개별 transitive override로 대체하지 않습니다.

보안 헤더는 `next.config.ts`의 `headers()`가 모든 경로에 붙입니다: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`(+`frame-ancestors 'none'`), `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`(카메라·마이크·위치 등 차단), `Cross-Origin-Opener-Policy: same-origin`이며 `poweredByHeader: false`입니다. HSTS는 Vercel이 붙입니다. 공개 페이지가 SSG라 nonce를 쓸 수 없어 [Next 공식 CSP 가이드](https://nextjs.org/docs/app/guides/content-security-policy)의 "Without Nonces" 방식(`script-src 'self' 'unsafe-inline'`)을 쓰고, 외부 출처는 GA4(`*.googletagmanager.com`, `*.google-analytics.com`, `*.analytics.google.com`)와 `API_URL`만 허용합니다. 새 외부 스크립트·이미지·API를 쓰면 CSP에 출처를 추가하고, 로컬 production 빌드에서 콘솔의 `Content Security Policy` 위반이 없는지 확인합니다.

공식 GitHub Dependabot alerts/security updates로 공개된 취약점의 수정 PR을 받고, Secret scanning/Push protection으로 지원되는 인증 정보 패턴을 검사합니다. 저장소 설정은 GitHub에서 관리하며 같은 기능의 자체 scripts를 추가하지 않습니다. 자동 머지는 사용하지 않습니다. 아직 advisory에 없는 사전 공지는 별도 P1 이슈로 추적합니다.

CI Actions는 공식 저장소에서 확인한 전체 commit SHA로 고정하고 버전을 주석으로 남깁니다. annotated tag는 tag object가 아닌 최종 commit을 사용합니다. `contents: read`, 수동 `workflow_dispatch` 이벤트와 checkout의 `persist-credentials: false`를 유지하며 앱 검사에 Production 비밀을 전달하지 않습니다. [GitHub 보안 지침](https://docs.github.com/en/actions/reference/security/secure-use)에 따라 업데이트 때 새 공식 release commit과 변경 내용을 확인하고 PR과 수동 실행으로 검증합니다.

실제 환경 파일·Vercel 로컬 설정·개인키·브라우저 인증 상태·검사 산출물은 `.gitignore`로 제외하고 `.env.example`에는 키 이름과 빈 예시만 둡니다. `NEXT_PUBLIC_*`는 공개 번들/Client Props에 노출될 수 있으므로 인증 토큰을 넣지 않습니다. GA 측정 ID는 공개 태그 식별자입니다. 커밋 전에는 staged 파일과 이력을 redacted secret scanner로 검사하고 보고서는 저장소 밖에 둡니다. ignore 규칙은 이미 추적된 파일이나 과거 커밋을 제거하지 않습니다. 누출이 발견되면 실제 값을 Issue/PR/로그에 붙이지 않고 먼저 폐기·교체합니다.

새 기본 컴포넌트를 추가하는 방법은 [프론트엔드 아키텍처](frontend-architecture.md#컴포넌트-규칙)에 있습니다. `next build --webpack`은 [공식 CLI](https://nextjs.org/docs/app/api-reference/cli/next)가 지원하는 옵션이며, Turbopack으로 바꾸려면 렌더링·번들·성능을 따로 검증합니다.
