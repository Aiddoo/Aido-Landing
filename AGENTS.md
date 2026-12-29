# Aido Landing

아이두(Aido)의 한영 공식 사이트입니다. Next.js 16 App Router를 사용합니다. 실행 명령은 [README](README.md)에 있습니다.

## 먼저 확인할 것

- 작업할 코드와 가까운 테스트를 읽습니다. Next.js를 바꿀 때는 설치된 버전의 `node_modules/next/dist/docs/`에서 해당 API를 먼저 확인합니다.
- 정규 주소는 `https://aido.kr/{ko|en}/…`입니다. 공식 도메인·스토어·채널 URL은 `src/lib/seo.ts`에서 가져옵니다.
- 공개 문서는 Git 콘텐츠로 정적 생성합니다. `[locale]/(static)`의 `dynamic = 'error'`와 `dynamicParams = false`를 유지합니다. 초대 코드 페이지만 요청마다 조회합니다. 스크립트 없이도 이름과 코드 유효성을 알 수 있게 결과를 첫 HTML에 담습니다.

## 코드 작성

- `app/`은 경로 검증·메타데이터·렌더링을 맡습니다. `features/<기능>/pages/`에서 섹션이 화면 순서대로 읽히게 씁니다. Client Component에는 상호작용에 필요한 값만 전달합니다.
- `domains/<이름>.model.ts`에 클라이언트 모델·순수 함수·`XxxPolicy`를 모읍니다. 외부 응답은 `apis/`에서 검증·변환합니다. 화면은 모델을 첫 인자로 Policy를 호출합니다. 타입 단언과 non-null 단언을 피하고 `satisfies`와 타입 좁히기를 씁니다.
- 규칙을 바꿀 때 같은 폴더의 `*.model.test.ts`에 기대 동작을 한국어로 적고 `// Given`, `// When`, `// Then`으로 나눕니다. 정상·경계·실패 사례를 포함합니다.
- 기본 UI는 `src/components/ui/`의 shadcn·Base UI 구현부터 찾습니다. 종이색, 크레용 선, 타이포그래피와 다크 모드 토큰을 유지합니다.
- UI 문구는 `src/i18n/messages/`에서 ko/en을 함께 고칩니다. 법적 문서는 `src/content/legal/`의 Markdown 쌍을 유지합니다.

## 공개 정보와 보안

- 앱 출시일·심사 제출일·서비스 적용일을 구별합니다. 문구 수정은 실제 편집일에만 반영합니다. 내부 작업은 공개 기록에서 뺍니다.
- 분석은 허용된 경로와 이벤트만 전송합니다. 초대 코드·회원 식별값·메모·할 일 본문은 제외합니다. GA4는 Consent Mode v2 기본 거부, 동의 후에만 분석 쿠키를 허용합니다. Vercel Analytics는 운영에서 쿠키 없이 사용합니다.
- Google·네이버 소유 확인 파일과 폰트 OFL 라이선스를 보존합니다. 장기 캐시하는 파일의 내용이 바뀌면 해시 이름도 다시 생성합니다.
- 로컬에서는 변경한 부분을 검사하고 머지 전에 `pnpm check`를 실행합니다. PR에는 결과를 기록합니다. 배포는 Vercel Git 연동으로 `main`만 빌드합니다. 수동 `vercel --prod`는 사용하지 않습니다.

## 작업별 안내

| 작업 | 문서 |
|---|---|
| 폴더·도메인·Props·공용 UI | [프론트엔드 아키텍처](docs/frontend-architecture.md) |
| 라우팅·초대·메타데이터·RSS·llms.txt | [렌더링과 SEO](docs/rendering-seo.md) |
| 버전 소개·스토어 문안·법적 문서 | [업데이트 기록](docs/updates.md) |
| 분할 폰트·라이선스 | [폰트 안내](public/fonts/README.md) |
| 검색 도구·분석·동의 | [검색·분석 운영](docs/analytics.md) |
| Issue·PR·검증·보안·배포 | [기여와 배포](docs/contributing.md) |

상호 **레드밴드 / RedBand**, 대표 **김용민 / Yongmin Kim**, 문의 **matthew@redband.co.kr**.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
