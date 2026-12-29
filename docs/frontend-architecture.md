# 프론트엔드 아키텍처

기능을 바꿀 때는 해당 `pages/`에서 화면 순서를 읽고, 판단이 필요한 줄에서 `XxxPolicy`를 따라가면 됩니다. 기능 가이드를 예로 들면 [경로](../src/app/%5Blocale%5D/%28static%29/features/%5Bslug%5D/%28detail%29/page.tsx)에서 언어와 가이드를 확인하고 [화면](../src/features/feature-guides/pages/feature-guide-page.tsx)에서 섹션을 조립합니다. 대표 화면 선택과 설명 개수 검증은 [가이드 모델](../src/features/feature-guides/domains/feature-guide.model.ts)이 맡습니다.

## 폴더와 의존 방향

`src/app/`이 기능을 조립합니다. 기능마다 필요한 폴더만 두고 한 번 쓰는 짧은 조각은 호출부 가까이에 둡니다.

```text
src/
  app/[locale]/             Next.js 레이아웃, 경로, metadata, Route Handler
  features/<기능>/
    pages/                  페이지에 나오는 순서대로 섹션과 데이터를 조립
    components/             해당 기능의 화면과 상호작용
    domains/                모델, 순수 함수, Policy, 바로 옆의 단위 테스트
    data/                   Git 콘텐츠와 공개 문서 구성
    apis/                   API, 파일, 저장소, 분석 SDK와의 입출력
    hooks/                  기능에 필요한 React 상태와 구독
  components/               공용 UI, 레이아웃, 손그림, 미디어, 내비게이션, SEO
  hooks/                    여러 기능에서 쓰는 훅
  i18n/messages/            기능별 한국어와 영어
  content/legal/            법적 문서의 한영 Markdown
  lib/                      사이트 주소, 공개 경로, 날짜와 문자열 처리
tests/                      assets, build, browser 검증
```

[Frontend Fundamentals](https://frontend-fundamentals.com/code-quality/code/)의 네 기준으로 경계를 정합니다.

| 기준 | 아이두에서 적용하는 방법 |
|---|---|
| 가독성 | [홈](../src/features/landing/pages/landing-page.tsx)은 섹션 이름만 읽어도 화면 순서가 보입니다. 하루 예시의 각 장면은 `landing/components/day/`에 모읍니다. |
| 예측 가능성 | `findBySlug`는 없으면 `undefined`를 돌려주고 `requireBySlug`는 잘못된 콘텐츠 참조를 오류로 알립니다. 조회와 분석 전송을 같은 함수에 넣지 않습니다. |
| 응집도 | 한도는 현재 요금제 표 한 곳에서 고칩니다. 홈 미리보기와 전체 표, `llms.txt`가 `PlanComparisonPolicy`를 함께 씁니다. 과거 버전 소개는 출시 당시 값으로 남깁니다. |
| 결합도 | 브라우저에서 경로만 필요하면 `feature-guide-routes.ts`와 `release-highlight-paths.ts`를 읽습니다. 앱 화면 목록이나 릴리스 본문을 함께 가져오지 않습니다. |

## 도메인과 Policy

`domains/<이름>.model.ts`의 위쪽에 클라이언트가 사용하는 모델을 선언하고, 그 아래에 이름 있는 순수 함수와 조합한 `XxxPolicy`를 둡니다. 모델이 있으면 첫 인자로 받고, 언어·현재 시각·목표 값 등 필요한 입력만 뒤에 받습니다. 입력을 바꾸지 않고 계산 결과를 반환합니다. 화면은 Policy를 호출합니다.

- 네트워크와 저장소에서 읽은 값은 `unknown`으로 다룹니다. [초대 API](../src/features/invite/apis/fetch-invite-preview.server.ts)는 응답 모양을 검증하고 `profileImage`를 `catKey`로 바꿉니다. [초대 모델](../src/features/invite/domains/invite.model.ts)은 `Inviter`의 이름과 허용된 고양이 키만 사용합니다. 새 응답 필드가 추가돼도 클라이언트에 자동으로 넘어가지 않습니다.
- 런타임 검증이 필요한 모델은 Zod 스키마와 `z.infer`를 함께 둡니다. Git에 적은 정적 자료는 `interface`, 판별 가능한 유니온, `satisfies`로 검사합니다. 언어별 설명 개수나 실제 파일의 존재 여부는 별도로 테스트합니다.
- 도메인은 React, Next.js, 화면 컴포넌트에 의존하지 않습니다. [oxlint 설정](../.oxlintrc.json)이 순환 참조와 프레임워크·입출력 의존성을 검사합니다. 모델에서 직접 `fetch`, `localStorage`, `Date.now()`, `Math.random()`을 쓰면 오류가 납니다. 타입 좁히기와 `as const`를 활용하고 `as SomeType`, non-null 단언, `any`를 사용하지 않습니다.

| 변경하려는 동작 | 먼저 볼 모델 |
|---|---|
| 기능별 묶음·대표·관련 가이드와 캡처 | [FeatureGuidePolicy](../src/features/feature-guides/domains/feature-guide.model.ts) |
| 요금제별 한도와 앱 비교표의 열 순서 | [PlanComparisonPolicy](../src/features/feature-guides/domains/plan-comparison.model.ts), [ComparePolicy](../src/features/compare/domains/compare.model.ts) |
| 출시·서비스 기록의 월별 목록과 버전별 소개 | [UpdatePolicy](../src/features/updates/domains/update.model.ts), [ReleaseHighlightPolicy](../src/features/updates/domains/release-highlight.model.ts) |
| RSS 항목 선택과 수정일 | [FeedPolicy](../src/features/discovery/domains/feed.model.ts) |
| 초대 코드 검증·복사·스토어 전달 | [InvitePolicy](../src/features/invite/domains/invite.model.ts) |
| 공개 경로·이벤트 검증과 동의 만료 | [AnalyticsPolicy](../src/features/analytics/domains/analytics.model.ts), [ConsentPolicy](../src/features/analytics/domains/consent.model.ts) |
| 약관 조항과 고정 앵커 | [LegalDocumentPolicy](../src/features/legal/domains/legal-document.model.ts) |

### 테스트

`*.model.test.ts`에 어떤 상황에서 어떤 결과가 필요한지 한국어로 적습니다. `// Given`은 최소 입력, `// When`은 순수 함수나 화면이 부르는 Policy 실행, `// Then`은 사용자가 관찰할 수 있는 결과입니다. 예를 들어 [피드 테스트](../src/features/discovery/domains/feed.model.test.ts)는 기록이 늘어도 가이드 링크가 사라지지 않는지 확인합니다. [초대 테스트](../src/features/invite/domains/invite.model.test.ts)는 없는 코드와 일시적인 조회 실패를 구별합니다. 시간은 인자로 주고 입출력은 경계에서 대역으로 교체합니다.

## 서버와 클라이언트

- `page.tsx`는 언어·슬러그 확인, 정적 경로, 메타데이터, 요청에 필요한 데이터 준비를 맡습니다. `generateMetadata`와 공유 이미지가 같은 입력 검사를 쓰면 해당 경로 옆에 해석 함수를 둡니다. 페이지마다 별도 컨테이너나 공통 페이지 팩토리를 만들 필요는 없습니다.
- 본문은 Server Component에서 만듭니다. FAQ와 보관함은 `<details>`, 패치노트 분류는 라디오와 `:has()`로 동작합니다. 상태·구독·브라우저 API가 필요한 가장 작은 경계에 `'use client'`를 둡니다. 데이터 전체를 props로 전달하지 않습니다.
- [모바일 메뉴](../src/components/navigation/mobile-menu.tsx)는 첫 HTML의 `<details>`로 바로 열립니다. 스크립트가 연결되기 전에 연 메뉴는 닫거나 다운로드로 이동할 때까지 유지합니다. 메뉴가 열린 채 [다운로드 영역](../src/components/marketing/download-section.tsx)으로 초점이 이동하면 머리글 고정을 풀어 두 스토어 버튼이 보이게 합니다. 메뉴가 닫혀 있으면 `#download` 주소로 들어와도 머리글은 고정됩니다. 시트 코드는 처음 열 때 불러옵니다.
- 초대 경로는 검증한 코드와 서버 조회 결과를 `Invitation`으로 묶습니다. [InvitePage](../src/features/invite/pages/invite-page.tsx)는 이 결과로 인사말을 보여 주고 `InvitePolicy.shareableCode(invitation)`을 한 번 호출합니다. 복사와 설치 링크가 같은 값을 씁니다. 복사 버튼에는 `invite.code`를, 오류 경계에는 다시 시도할 때 필요한 문구만 전달합니다. 실패 종류와 보호 헤더는 [초대 링크](rendering-seo.md#친구-초대-링크)에 정리했습니다.
- React Compiler가 켜져 있습니다. 렌더링 비용을 측정한 뒤 필요한 최적화만 적용합니다. [빌드 테스트](../tests/build/pages.test.ts)가 브라우저에 공개 본문 카탈로그가 섞이는지 검사합니다.

## 컴포넌트 규칙

1. [기본 UI](../src/components/ui/)에서 버튼·탭·표·메뉴·시트 등을 먼저 찾습니다. 추가할 때는 [shadcn의 Base UI 구현](https://ui.shadcn.com/docs/components/base/button)과 [프로젝트 설정](../components.json)을 기준으로 접근성, 키보드 동작, `data-slot`, 기존 토큰을 확인합니다.
2. `ComponentProps<typeof 원본>`에서 바꾸는 값만 `Omit`합니다. 원본이 `open/onOpenChange`, `value/onValueChange`를 쓰면 그 이름을 유지합니다. 링크는 `Link`에 `buttonVariants`를 적용해 이동 의미를 살립니다.
3. `MarketingLayout`이 섹션 간격을 정하고 `PageHero`, `Section`, `SplitSection`, `SketchCard`가 내용을 그립니다. 부모가 바깥 여백과 위치를 정합니다. `ui/layout`의 `HStack`, `VStack`, `Grid`, `Centered`, `ReadableContent`는 서버에서도 쓸 수 있고 `render={<section />}`처럼 태그를 고릅니다.
4. 내부 경로는 `localizedPath`와 `Link`, 같은 페이지는 `<a href="#…">`를 씁니다. `HashFocus`가 도착한 제목으로 포커스를 옮깁니다. 새 창은 `rel="noopener noreferrer"`와 새 창 안내를 함께 둡니다.

### 디자인 토큰

[globals.css](../src/app/globals.css)에서 종이색 `background`, 카드 `card`, 구역별 `crayon-*`, 행동 강조색 `brand`를 관리합니다. 주황 버튼은 `primary-foreground`로 대비를 맞추고 새 토큰에는 `.dark` 값도 둡니다. 제목은 Aido Hand, 본문은 Wanted Sans입니다. 화면 폭·여백은 `max-w-site`, `px-gutter`, `px-page`, `px-inset`, `gap-section`을 사용합니다. `--spacing-*`와 `--container-*`에 같은 이름을 쓰면 `max-w-*`가 간격 값이 될 수 있습니다.

[sketch.css](../src/components/sketch/sketch.css)의 `sketch-frame`은 상자 바깥까지 그립니다. 캡처를 잘라야 할 때는 안쪽 `ScreenPeek`에만 잘라내기를 적용합니다. 모션은 동작 줄이기 설정을 따릅니다. `src/lib/cn-tables.ts`는 빌드에서 `withCn`이 생성합니다. 직접 수정하지 않습니다.
