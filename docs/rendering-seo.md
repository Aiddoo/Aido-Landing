# 렌더링과 검색

언어 경로의 `{locale}`은 `ko` 또는 `en`입니다. 공개 콘텐츠는 Git으로 관리합니다. 새 릴리스나 문구 변경을 반영할 때 빌드에서 한영 HTML과 검색 파일을 함께 만듭니다.

## 렌더링 전략

| 주소 | 처리 위치 | 동작 |
|---|---|---|
| `/{locale}/*` 공개 문서 | `app/[locale]/(static)` | Server Component로 정적 생성합니다. ISR을 쓰지 않습니다. |
| `/{locale}/invite` | `(static)/invite` | 코드가 없는 안내입니다. HTML은 미리 만들고 검색과 공유 캐시에서 제외합니다. |
| `/{locale}/invite/{code}` | `(dynamic)/invite/[inviteCode]` | `force-dynamic`으로 요청마다 조회 결과를 첫 HTML에 담습니다. |
| `/`, `/features/…`, `/i/…` 등 언어 없는 주소 | [Proxy](../src/proxy.ts) | 주소창을 유지하며 언어가 있는 경로로 rewrite합니다. 응답에는 `private, no-store`를 적용합니다. |
| RSS·llms.txt·공유 이미지·사이트맵·robots | `app/`의 Route Handler와 파일 규약 | 빌드에 포함합니다. 언어·슬러그에 따라 달라지는 결과는 `generateStaticParams`로 열거합니다. |

`[locale]/layout.tsx`가 `<html lang>`, `<body>`와 공통 메타데이터, 테마, 분석 설정을 담당하는 [루트 레이아웃](https://nextjs.org/docs/app/api-reference/file-conventions/layout)입니다. `(static)/layout.tsx`의 `dynamic = 'error'`는 요청 시점 데이터가 공개 본문에 섞이면 빌드를 중단시킵니다. `dynamicParams = false`와 경로 검사가 미등록 언어·슬러그를 404로 처리합니다.

언어가 있는 주소에서는 URL을 우선합니다. 다른 언어로 이동할 때만 `NEXT_LOCALE` 쿠키를 갱신하고, 같은 언어 쿠키나 prefetch 요청은 Proxy를 건너뜁니다. 언어가 없는 주소는 유효한 쿠키, `Accept-Language`의 우선순위, 기본 언어 `ko` 순서입니다. [언어 선택](../src/i18n/request-locale.ts)은 가중치 0과 와일드카드도 구분합니다. 옛 `/services`와 `/features/memo`는 [리다이렉트 설정](../next.config.ts)이 `/features`와 `/features/voice-notes`로 영구 이동합니다.

### 언어 선택과 캐시

`/`와 `/privacy`는 같은 주소에서도 방문자에 따라 다른 문서를 반환합니다. [Proxy](../src/proxy.ts)가 설정한 `private, no-store`가 최종 HTML과 서버 컴포넌트 응답에 남아야 합니다. `/ko/privacy`와 `/en/privacy`처럼 언어가 고정된 공개 문서는 정적 캐시를 유지합니다.

Next.js 16.5.3에서 `next start --hostname 127.0.0.1`로 실행하면 기본 URL 정규화가 내부 이동 주소를 `localhost`로 바꿔 공유 캐시 헤더가 남았습니다. [`skipProxyUrlNormalize`](https://nextjs.org/docs/app/api-reference/config/next-config-js/skipProxyUrlNormalize)로 요청과 이동 대상의 호스트를 유지합니다. [브라우저 검사](../tests/browser/navigation.spec.ts)가 이 조건에서 최종 응답을 확인합니다. 배포 후에는 [CDN이 Proxy보다 먼저 응답하지 않는지](https://nextjs.org/docs/app/guides/cdn-caching)와 같은 주소에서 언어를 바꿨을 때의 응답을 별도로 확인합니다.

## 친구 초대 링크

1. `/i/{code}`는 `InvitePolicy`로 공백과 하이픈을 정리하고 대문자로 바꿉니다. 형식이 맞으면 언어별 코드 페이지, 틀리면 정적 안내로 보냅니다. 임의의 쿼리는 넘기지 않습니다.
2. 유효한 코드만 서버에서 `GET /v1/invites/{code}`로 조회합니다. [API 어댑터](../src/features/invite/apis/fetch-invite-preview.server.ts)는 응답에서 이름과 허용된 고양이 키만 읽습니다. 8초가 지나면 요청을 중단하고 일시적 오류를 표시합니다. 쿠키·리퍼러·캐시·리다이렉트를 사용하지 않습니다.
3. 초대 페이지는 첫 HTML에 인사말과 설치 링크를 함께 담습니다. [React 스트리밍](https://nextjs.org/docs/app/guides/streaming#the-html-stream)에서 로딩 화면을 교체하려면 스크립트가 필요합니다. 초대 코드는 스크립트 없이도 결과를 보여 주기 위해 서버에서 조회를 마칩니다. 첫 응답은 조회 시간만큼 늦어집니다. 브라우저는 초대 API를 호출하지 않습니다.
4. `InvitePolicy.shareableCode`는 정상 초대와 유효성을 확정할 수 없는 일시적 오류에서 코드를 유지합니다. 존재하지 않거나 바뀌었거나 사용할 수 없는 코드와 렌더링 실패에서는 숨깁니다. Google Play는 유효한 전달 값이 있을 때만 Install Referrer에 코드를 넣습니다. App Store는 전용 제품 페이지로 연결합니다.
5. 짧은 링크와 언어별 안내·코드 페이지에 `no-referrer`, `private, no-store`, `X-Robots-Tag: noindex, nofollow`를 적용합니다. 초대는 대표 주소·언어 대체 링크·사이트맵·RSS·`llms.txt`에서 제외합니다. 공유 제목과 이미지에 이름이나 코드를 넣지 않습니다. 분석 경로는 코드와 쿼리를 버린 `/{locale}/invite`입니다.

`public/.well-known/`의 `apple-app-site-association`과 `assetlinks.json`은 언어 처리에서 제외하고 `application/json`으로 응답합니다. iOS는 `/i/*`를 연결합니다. Android는 Play Console의 **앱 서명 키** 지문을 사용합니다. 서명 키 교체 시 지문도 갱신합니다.

## 색인할 페이지 추가

1. `src/lib/public-routes.ts`의 `publicPaths`에 언어 없는 경로를 등록합니다. `IndexablePath`에는 초대 경로가 들어갈 수 없습니다. 가이드는 `feature-guide-routes.ts`, 버전 소개는 `release-highlight-paths.ts`에서 자동으로 합쳐집니다.
2. 라우트에 `PageProps`를 지정하고 `await params`로 언어와 슬러그를 확인합니다. 동적 세그먼트는 `generateStaticParams`로 열거합니다. 화면·메타데이터·공유 이미지는 같은 `resolveGuide` 또는 `resolveRelease`로 동일한 글을 고릅니다.
3. `generateMetadata`에서 [buildPageMetadata](../src/lib/page-metadata.ts)를 호출합니다. 제목에 Aido가 이미 있으면 한 번만 표시합니다. 대표 주소는 `https://aido.kr/{locale}/…`, 대체 언어는 ko·en과 한국어 x-default입니다. Next.js가 중첩 메타데이터를 얕게 합치므로 Open Graph와 Twitter 항목은 페이지마다 완성된 객체를 만듭니다.
4. `WebPageData`에 화면 설명과 실제 변경일을 넣고 [사이트맵](../src/app/sitemap.ts)에 같은 값을 연결합니다. [llms.txt 목록](../src/features/discovery/data/llms.ts)과 내부 링크도 확인합니다. 검색 가능한 본문에 `h1`은 한 개만 둡니다.
5. 운영 브랜치는 크롤링을 허용합니다. Preview는 `noindex`와 `robots.txt`의 차단을 유지합니다. [robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)는 접근 권한을 검사하지 않습니다. 인증이 필요한 정보는 공개 HTML·RSC 데이터·검색 파일에서 제외합니다.

### 변경일의 출처

| 문서 | 기준 |
|---|---|
| 홈 | `homeUpdatedAt`이 홈 내용 수정일과 최신 앱 출시일 중 늦은 날을 고릅니다. |
| 기능 소개·가이드 | `featuresHubUpdatedAt`에 소개와 가이드의 실제 변경일을 반영합니다. 각 가이드는 자체 `updatedAt`을 씁니다. |
| 앱 비교 | `COMPARE_UPDATED_AT`을 씁니다. |
| 패치노트·버전 소개 | `patchNotesUpdatedAt`이 출시·서비스 적용·심사 제출·편집 날짜를 반영합니다. 각 소개는 출시일과 소개의 `updatedAt`을 구분합니다. |
| 약관·개인정보·계정 삭제 | `legalDocuments`의 `updatedAt`을 씁니다. 시행일은 Markdown 원문에 있습니다. |

빌드 시각으로 날짜를 일괄 갱신하지 않습니다. [Google의 사이트맵 안내](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)에 맞춰 실제 내용이 바뀐 날을 사용합니다.

## 검색어와 AI 검색

한국어 홈은 **AI 투두 플래너·할 일 관리**, 영어 홈은 **AI to-do list·voice·calendar**에 초점을 둡니다. 세부 의도는 해당 기능의 제목과 본문에 답을 둡니다. 음성 입력은 `/features/ai-todo`, 회의 녹음 요약은 `/features/voice-notes`, 달력 위젯은 `/features/widgets`, 친구와 할 일 공유는 `/features/shared-todo`로 이어집니다. 앱별 차이는 `/compare`의 비교 기준과 함께 설명합니다.

검색어는 실제 기능과 사용자 질문을 기준으로 고릅니다. [제목 작성 지침](https://developers.google.com/search/docs/appearance/title-link)에 따라 같은 단어를 반복하지 않습니다. [Google은 meta keywords를 순위에 사용하지 않습니다](https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag). 노출과 클릭은 [검색·분석 운영](analytics.md)에 따라 배포 후 확인합니다.

- [Google의 AI 검색 안내](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)에 맞춰 답변·이용 한도·단계·FAQ와 관련 링크를 초기 HTML에 제공합니다. 공개 사실과 일치하는 구조화 데이터만 작성합니다. 순위와 AI 인용 여부는 별도 측정 대상입니다.
- `SiteIdentityData`는 Organization·WebSite, 홈은 MobileApplication, 각 색인 문서는 WebPage 또는 CollectionPage를 제공합니다. 위치 경로와 목록, FAQ는 실제 화면에 해당 항목이 있는 곳에서만 표시합니다. `StructuredData`는 [Next.js JSON-LD 안내](https://nextjs.org/docs/app/guides/json-ld)에 따라 `<`를 이스케이프합니다.
- `/llms.txt`는 [llms.txt 제안](https://llmstxt.org/)을 따르는 선택적 안내입니다. 제목과 한영 요약 뒤에 기기·요금제·AI 처리 안내·현재 버전을 싣고 H2 아래에 언어별 링크를 둡니다. FAQ의 `aiDataUse`와 요금제 표를 재사용합니다. 각 색인 문서에서 `rel="describedby"`로 연결합니다.
- `/{locale}/feed.xml`은 언어별 RSS 2.0입니다. `FeedPolicy`는 독립 주소가 있는 가이드와 버전 소개를 모두 남기고, 총 40개를 목표로 남는 자리에 최신 기록을 담습니다. 독립 문서가 40개를 넘으면 모두 유지합니다. 채널과 항목의 최근 변경일을 `lastBuildDate`에 쓰고, 날짜만 있으면 한국 시각 자정으로 해석합니다.

## 미디어와 공유 이미지

- `pnpm images:generate`가 `public/responsive/`의 WebP와 실제 너비별 후보 목록을 만듭니다. [ResponsiveImage](../src/components/media/responsive-image.tsx)는 [getImageProps](https://nextjs.org/docs/app/api-reference/components/image#getimageprops)로 크기와 지연 로딩을 정하고 같은 후보를 `srcSet`과 사전 로딩에 씁니다. [HTML 규격](https://html.spec.whatwg.org/multipage/images.html#srcset-attributes)에 따라 900px 파일은 `900w`로 표시합니다. `getScreenSource`는 서버에서 해당 화면의 후보만 꺼냅니다. `tests/assets/`는 이미지 바이트와 파일명을, `tests/build/`는 HTML의 후보와 크기 지정을 검사합니다.
- 영상은 `pnpm videos:generate -- <원본 폴더>`로 WebM·MP4·WebP 포스터를 만듭니다. 기기 녹화의 프레임 간격이 일정하지 않아 원본 시각 기준으로 자릅니다. 개인 정보·개발용 버튼을 확인하고 `AutoplayVideo`에서 화면 근처일 때만 재생합니다. 동작 줄이기에서는 포스터를 사용합니다.
- Aido Hand와 Wanted Sans는 로컬 WOFF2로 제공합니다. 제목 글꼴 한 조각을 미리 받습니다. 생성과 라이선스는 [폰트 안내](../public/fonts/README.md)를 따릅니다.

### 공유 카드

빌드할 때 `ImageResponse`로 1200×630 PNG를 만듭니다. `assets/og/`의 WOFF 글꼴과 PNG로 변환한 앱 화면을 씁니다.

- 홈과 법적 안내 페이지는 언어별 `[locale]/opengraph-image`와 그 표지의 제목을 함께 씁니다.
- 별도 카드가 있는 화면은 `opengraph-image.tsx`를 해당 경로에 두고 `page.tsx`를 URL에 포함되지 않는 `(overview)/` 또는 `(detail)/`에 둡니다. 페이지가 상위 경로에서 그림 주소를 받아 쓰면 빌드별 파일명과 쿼리를 직접 조합할 필요가 없습니다.
- [generateMetadata의 parent](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function)에서 Next.js가 생성한 그림의 주소와 규격을 받습니다. [describeCover](../src/lib/page-metadata.ts)로 해당 언어의 표지 제목과 설명을 붙입니다. [명시한 이미지가 파일 기본값보다 우선](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image#precedence-with-metadata-exports)합니다. Open Graph와 X는 같은 이미지와 대체 문구를 씁니다.
- 앱에서 공유하는 초대용 PNG는 1600×800입니다. 이미 배포된 앱이 사용하는 `/images/invite-share.png`와 `/images/invite-share-en.png` 주소를 유지합니다. 초대 코드와 친구 이름은 공유 메타데이터에 넣지 않습니다.

## 검증

`pnpm build:production` 후 `pnpm test:build`로 실제 HTML과 manifest, 검색 파일을 검사합니다. [페이지 검사](../tests/build/pages.test.ts)는 빌드한 한영 문서 목록을 공개 경로와 대조합니다. [검색 파일 검사](../tests/build/discovery.test.ts)는 공개 링크·날짜·요금제·소유 확인 파일을, [브라우저 검사](../tests/browser/invite.spec.ts)는 모의 API와 초대 응답의 보호 헤더를 확인합니다.
