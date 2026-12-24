# 프론트엔드 아키텍처

구조·컴포넌트·상태를 바꿀 때 참고합니다. 렌더링 전략과 라우팅은 [렌더링과 SEO](rendering-seo.md)에서 관리합니다.

## 폴더

```text
src/
  app/                    # 라우트. params 검증·metadata·static params만 맡고 화면은 features에서 가져온다
    [locale]/(static)/    # 공개 페이지(SSG)
    [locale]/(dynamic)/   # 초대 코드 페이지(요청마다 SSR)
  features/{기능}/
    domains/              # {이름}.model.ts — Zod 스키마·z.infer 타입·순수 함수·XxxPolicy
    apis/                 # 외부 API·파일·저장소·SDK와 만나는 곳
    queries/              # TanStack Query 키와 queryOptions
    hooks/                # 그 기능만 쓰는 React 훅
    components/           # 그 기능만 쓰는 UI
    pages/                # 화면. 위에서 아래로 읽힌다
    data/                 # Git으로 관리하는 콘텐츠 목록
  components/
    ui/                   # Base UI를 감싼 기본 컴포넌트, ui/layout은 레이아웃 원시 컴포넌트
    sketch/               # 손그림 테두리·낙서·테이프·메모지 같은 그림 재료
    layout/               # 머리글·바닥글·섹션 틀
    marketing/            # 두 기능 이상이 쓰는 랜딩 UI
    media/                # 기기 틀·앱 화면·영상과 이미지 loader
    navigation/ theme/ seo/ fonts/
  hooks/                  # 두 기능 이상이 쓰는 훅
  i18n/                   # 언어 설정, messages/{영역}.ts에 ko/en을 함께 둔다
  content/legal/          # 약관·개인정보처리방침 한영 Markdown
  lib/                    # 도메인·스토어 상수, 공개 경로, 날짜 같은 작은 도구
tests/
  assets/                 # 커밋한 이미지·영상·폰트 파일
  build/                  # 빌드 결과(HTML·사이트맵·llms.txt)
  browser/                # Playwright
```

- 가까운 곳에 둡니다. 한 화면만 쓰는 컴포넌트는 그 페이지 파일 아래에, 한 기능만 쓰면 그 기능 폴더에, 두 기능 이상이 쓸 때 `src/components`로 올립니다.
- 단위 테스트는 대상 옆에 `*.test.ts`로 둡니다. 특정 소스 하나에 속하지 않는 검사만 `tests/`에 둡니다.
- 폴더 사이 순환 참조와 `domains/`가 React·Next·TanStack Query·컴포넌트를 가져오는 것은 oxlint가 막습니다.

## 도메인과 Policy

업무 규칙은 `domains/{이름}.model.ts` 한 곳에 모읍니다. 스키마가 타입의 원본이고, 바깥에서는 `XxxPolicy`만 부릅니다.

| Policy | 맡는 규칙 |
|---|---|
| `InvitePolicy` | 초대 코드 검증·정규화, 화면과 스토어 링크에 실어도 되는 코드, 공개해도 되는 초대자 정보 |
| `AnalyticsPolicy` | 집계해도 되는 주소와 이벤트, `data-analytics` 변환 |
| `ConsentPolicy` | 동의 기록의 유효 기간, Consent Mode 값 |
| `UpdatePolicy` · `ReleaseHighlightPolicy` | 업데이트 제목·앵커·변경일·스토어 문안, 미리 보일 화면 |
| `LegalDocumentPolicy` | 약관 Markdown의 조항과 고정 앵커 |

규칙을 바꾸면 같은 폴더의 테스트를 먼저 고칩니다. 테스트 이름은 한국어로 결과를 적고, 준비가 길면 `// Given` `// When` `// Then`으로 나눕니다.

## 서버와 클라이언트

페이지와 화면은 Server Component입니다. `'use client'`는 눌러서 바뀌는 가장 작은 조각에만 둡니다(첫 화면 발도장, 고양이 고르기, 콕 찌르기, AI 예시, 복사, 언어 전환, 메뉴, 화면 모드, 동의 카드). 전체 문구를 클라이언트로 보내지 않고 필요한 문구만 props로 넘깁니다.

- 자바스크립트 없이 되는 것은 HTML과 CSS로 합니다. FAQ와 지난 업데이트는 `<details>`, 패치노트 종류 고르기는 라디오와 `:has()`입니다.
- 모바일 메뉴와 화면 모드 메뉴 코드는 처음 열 때 불러옵니다. 모바일 메뉴는 코드를 못 받거나 자바스크립트가 꺼져 있으면 `<details>` 메뉴로 대신합니다.
- React Compiler를 켜 두었으므로 `useMemo`·`useCallback`을 손으로 넣지 않습니다.
- 콘텐츠가 Git에 있어 공개 페이지에는 조회 라이브러리를 쓰지 않습니다. TanStack Query는 초대 코드 페이지에만 있고, 다른 페이지 번들에 들어가지 않는지 `tests/build/invite.test.ts`가 확인합니다.

### 초대 코드 페이지

`page.tsx`가 요청마다 새 `QueryClient`를 만들어 조회를 시작하고 기다리지 않습니다. 진행 중인 조회까지 `dehydrate`해 `HydrationBoundary`로 내려보내므로 화면 틀이 먼저 나가고, 같은 응답 안에서 친구 이름이 채워지며, 브라우저는 다시 요청하지 않습니다.

- 블록(`InviteGreeting`, `InviteCodeCopy`, `InviteStoreLinks`)은 검증한 코드만 받고, `X.Contents`가 `useSuspenseQuery(getInvitePreviewQueryOptions(code))`로 같은 결과를 나눠 씁니다. 로딩과 오류 모양은 `X.Loading`·`X.Error`에 둡니다.
- 없는 코드·바뀐 링크·네트워크 오류는 예외가 아니라 `failed` 결과입니다. 예상 밖 오류만 `InviteQueryBoundary`(`QueryErrorResetBoundary` + `ErrorBoundary` + `Suspense`)와 라우트의 `error.tsx`가 받습니다.
- 링크·캐시·개인정보 규칙은 [친구 초대 링크](rendering-seo.md#친구-초대-링크-i코드)에 있습니다.

## 레이아웃 컴포넌트

`@/components/ui/layout`에서 가져옵니다. Base UI와 같은 `render` 계약을 따라 `render={<section />}`처럼 의미 있는 태그로 바꿉니다. `useRender`는 훅이라 서버에서 쓸 수 없어, 배치만 하는 이 컴포넌트들은 훅 없는 `renderLayoutElement`로 같은 규칙을 구현합니다.

| 컴포넌트 | 역할 |
|---|---|
| `Box` | 의미 있는 태그로 감싸는 가장 작은 블록 |
| `HStack` / `VStack` | 가로 / 세로 배치. `gap`(1 = 4px, `section`은 큰 묶음 사이), `align`, `justify`, `wrap` |
| `Grid` | 격자. `columns`는 가장 넓은 화면의 열 수 |
| `Centered` | 가로·세로 가운데 |
| `ReadableContent` | 최대 폭과 화면 여백. `gutter`는 카드(`card`)와 본문(`text`)의 왼쪽 선을 맞춘다 |

페이지는 `MarketingLayout` 안에 `PageHero`, `Section`(제목 아래 내용), `SplitSection`(왼쪽 제목·오른쪽 내용), `SketchCard`를 쌓습니다. 섹션 사이 간격은 `MarketingLayout`이 정합니다.

## 컴포넌트 규칙

- **바깥 배치를 모릅니다.** 컴포넌트는 자기 margin·위치를 정하지 않고 부모가 `className`이나 레이아웃 컴포넌트로 정합니다.
- **원본 props를 지킵니다.** `ComponentProps<typeof 원본>`에서 바꿀 것만 `Omit`하고 나머지는 그대로 넘깁니다. 값은 `value`/`onValueChange`, 열림은 `open`/`onOpenChange`처럼 원본 이름을 씁니다.
- **데이터는 쓰는 곳에서 읽습니다.** 여러 단계로 내려보내지 않습니다.
- **역할이 있을 때만 나눕니다.** `XxxContainer`·`XxxView` 같은 이름뿐인 래퍼를 만들지 않습니다.
- **분기와 목록 처리**는 ts-pattern `match().exhaustive()`와 es-toolkit을 씁니다. 타입 단언(`as`)과 `!`는 lint가 막습니다(`as const`는 됩니다).
- **주석**은 코드로 알 수 없는 외부 제약과 이유만 적습니다.
- 경로는 `localizedPath()`로 만들어 `typedRoutes`가 검사하게 합니다.

새 기본 컴포넌트는 Base UI로 만들고 `ui/`에 둡니다. shadcn 레지스트리의 구현이 필요하면 `components.json` 설정으로 `pnpm dlx shadcn@latest add <이름>`을 실행한 뒤 아래 토큰과 손그림 테두리에 맞춥니다.

## 디자인 토큰

`src/app/globals.css` 한 곳에 있고, 손그림 테두리와 밑줄은 `src/components/sketch/sketch.css`의 유틸리티(`sketch-frame`, `sketch-button`, `sketch-underline`, `sketch-rule`…)입니다.

- **색**: 종이(`background`) 위에 카드(`card`), 구역을 나누는 크레용 색(`crayon-*`), 행동에만 쓰는 주황(`brand`). 주황 위의 글자는 대비 때문에 흰색이 아닌 `primary-foreground`입니다.
- **다크 모드**: `.dark`가 같은 이름의 값을 바꿉니다. 새 색은 두 모드에 함께 적습니다. next-themes가 첫 그리기 전에 기기 설정을 반영합니다.
- **글자**: 제목은 `font-display`(Aido Hand), 본문은 Wanted Sans. 크기는 `text-display-xl|lg|md|sm`, `text-title`, `text-body-lg|body`, `text-label|caption|micro`입니다.
- **폭과 여백**: `max-w-site`, `px-gutter`, `px-page`, `px-inset`, `gap-section`. `--spacing-*`와 `--container-*`에 같은 이름을 쓰면 `max-w-*`가 간격 값으로 바뀌므로 겹치지 않게 짓습니다.
- `sketch-frame`의 테두리는 상자 밖으로 그려져 `overflow-hidden`을 주면 잘립니다. 화면을 잘라 보일 때는 안쪽에 `ScreenPeek`를 씁니다.
- `cn`의 병합 표(`src/lib/cn-tables.ts`)는 `next.config.ts`의 `withCn`이 만드는 파일이라 직접 고치지 않습니다.

움직임은 누른 결과를 보일 때만 CSS로 넣고, 동작 줄이기 설정에서는 모두 끕니다.

## 이동과 포커스

내부 이동은 `<Link>`, 같은 페이지 앵커는 `<a href="#…">`입니다. 모든 공개 페이지 바닥글에 `#download`가 있어 머리글의 앱 다운로드는 페이지를 떠나지 않습니다. `HashFocus`가 도착한 섹션의 제목으로 포커스를 옮기고, 지금 보는 페이지의 링크를 다시 누르면 맨 위 제목으로 보냅니다. 바깥 링크는 `target="_blank"`와 `rel="noopener noreferrer"`, 스크린리더용 새 창 안내를 함께 둡니다.
