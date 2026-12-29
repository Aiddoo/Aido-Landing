# Aido Landing 검색·분석 운영

## 연결 대상

- 정규 웹사이트: https://aido.kr (ko/en 공개 페이지 54개).
- Search Console: `sc-domain:aido.kr`. `https://aido.kr/sitemap.xml`은 2026-10-04 확인 당시 성공적으로 읽혔고 14개 URL이 발견됐다. 이는 당시 관측값이며 현재 정규 페이지 수와 구분한다.
- GA4: 기존 Aido/Firebase 속성 `519461006` / 계정 `380211368` 안의 웹 스트림 **Aido Landing (aido.kr)** (`16039012294`). 모바일 iOS/Android 스트림과 구분해서 분석한다.
- 웹 측정 ID: `G-H6J12TDN8E`. 인증 비밀이 아닌 공개 Google 태그 식별자다. Vercel **Production**의 `NEXT_PUBLIC_GA_MEASUREMENT_ID`에만 설정한다.
- 공개 주소의 기준은 [사이트맵](https://aido.kr/sitemap.xml)입니다. 위 개수는 2026-12-29 빌드에서 확인했습니다. 새 페이지가 생기면 빌드한 사이트맵을 확인합니다.
- Vercel Production에서만 분석을 켭니다. 일반 로컬 빌드와 Preview에서는 공급자를 주입하지 않습니다. `pnpm build:production` 검사는 가짜 측정 ID를 사용합니다.

## 이벤트 계약

[analytics.model.ts](../src/features/analytics/domains/analytics.model.ts)의 스키마에서 허용한 이벤트와 값만 전송합니다. `page_view`는 라우트가 바뀔 때 별도로 보냅니다. 클릭 속성에 알 수 없는 키가 하나라도 있으면 이벤트 전체를 버립니다.

| 이벤트 | 전송할 때 | 허용하는 값 |
|---|---|---|
| `page_view` | 첫 방문과 유효한 경로 변경 | `page_location`, `page_path`, `page_type`, `site_locale`, 해당하는 경우 `feature_slug` |
| `download_click` | 스토어 버튼 선택 | `store`는 `app_store` 또는 `google_play`, `cta_placement`는 `hero`·`download`·`invite` |
| `select_content` | 기능 가이드 링크 선택 | `content_type`은 `feature_guide`, `item_id`는 대상 slug, `cta_placement`는 `home_guides`·`related_guides`·`features_hub` |
| `language_switch` | 현재와 다른 언어 선택 | `target_locale` |
| `invite_code_copy` | 복사 버튼 선택 | `copy_result`에 `copied` 또는 `manual`만 기록 |

Server Component는 `AnalyticsPolicy.toAttributes`로 `data-analytics`를 만듭니다. [클릭 리스너](../src/features/analytics/hooks/use-analytics-runtime.ts)가 속성을 확인하고 [track](../src/features/analytics/apis/analytics-tracker.ts)에서 현재 페이지와 함께 재검증합니다. 클라이언트 동작도 `track`으로 보냅니다. GA4에는 현재 페이지 정보를 더하고 Vercel은 SDK의 `beforeSend`에서 주소를 다시 정리합니다.

### 주소와 중복 집계

- `publicPaths`에 없는 화면으로 이동하면 직전 페이지·참조 주소와 중복 판정 기록을 비웁니다. 브라우저 주소가 먼저 바뀐 순간의 클릭도 새 주소를 확인합니다. 공개 화면에 다시 오면 페이지뷰를 한 번 보냅니다.
- 언어가 없는 주소는 실제 화면 언어로 기록합니다. `/i/{code}`와 `/{locale}/invite/{code}`는 모든 쿼리를 버리고 `/{locale}/invite`만 남깁니다. 버전 소개도 `patch_notes`로 묶습니다. `feature_slug`는 현재 가이드이고 `item_id`는 선택한 가이드입니다.
- 초대 밖에서는 `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`만 남깁니다. 값은 영문·숫자·밑줄·하이픈 1~100자입니다. 사람 이름, 이메일, 회원 ID, 메모나 할 일 내용을 캠페인 값에 넣지 않습니다.
- GA4의 Enhanced measurement와 자동 페이지뷰를 꺼 두고 `send_page_view: false`를 유지합니다. Vercel에도 `disableAutoTrack`을 설정합니다. 앵커 이동과 연속된 동일 주소는 중복 집계하지 않습니다. 외부 referrer는 GA4에 origin만 전달합니다. Vercel SDK가 읽는 브라우저 리퍼러는 별도입니다.
- [Vercel URL 필터](../src/features/analytics/apis/vercel-page-filter.ts)가 페이지뷰와 이벤트 주소를 정리합니다. SDK 요금제, 광고 차단기, 빠른 페이지 이탈로 수집 건수가 달라질 수 있습니다.

## 동의와 저장 실패

| 상황 | 처리 |
|---|---|
| 첫 방문·만료·잘못된 기록 | 하이드레이션 뒤 하단에 선택 카드를 엽니다. GA4의 분석·광고 동의 4종을 먼저 `denied`로 설정합니다. |
| 이전 수락 기록이 유효함 | `config`보다 앞서 `analytics_storage`만 `granted`로 바꿉니다. 광고 3종은 계속 거부하고 Google Signals와 광고 개인화 신호를 끕니다. |
| 거부·철회 | 분석 저장을 거부하고 기존 `_ga`·`_ga_*` 쿠키를 지웁니다. 동의 전과 거부 후에는 Consent Mode의 쿠키 없는 신호가 전송될 수 있습니다. |
| 거부 저장 실패 | 이전 허용 기록 삭제도 시도합니다. 쓰기와 삭제가 모두 막히면 현재 탭에서 이전 허용 값을 무시하고 오류를 알립니다. 새로고침 이후에는 삭제하지 못한 값이 남을 수 있습니다. |
| DNT 또는 GPC | 방문 시 저장된 선택보다 우선해 거부합니다. GA 스크립트를 불러오지 않고 쿠키 없는 Vercel 집계를 유지합니다. |

[ConsentPolicy](../src/features/analytics/domains/consent.model.ts)는 `localStorage` 키 `aido.analytics-consent.v1`의 180일 유효 기간을 확인합니다. [저장소](../src/features/analytics/apis/consent-store.ts)는 다른 탭의 변경과 만료를 구독합니다. 푸터 **쿠키 설정**에서 선택을 변경할 수 있고, Esc로 닫으면 처음 누른 버튼으로 포커스가 돌아갑니다. 지역별 동의 요건은 별도로 검토합니다.

## 보고서 사용

1. 웹 스트림 또는 Web 플랫폼으로 범위를 좁힙니다. Traffic acquisition에서 유입과 캠페인을 보고 Pages and screens에서 주요 화면별 클릭을 확인합니다.
2. `download_click`의 주요 이벤트는 세션당 1회, 원시 이벤트는 클릭마다 집계합니다. 실제 설치는 스토어와 앱의 `first_open`, 가입·구매는 앱 측정으로 구분합니다. 별도 시스템의 수치를 개인 식별값으로 이어 붙이지 않습니다.
3. Explore에서는 `site_locale`, `store`, `cta_placement`, `page_type`, `feature_slug`를 사용합니다. Vercel 페이지뷰와 GA4 모델링 결과를 구별합니다.
4. 검색어·노출·클릭·방문 URL은 Search Console에서 확인합니다. 웹 검색 실적에 AI 검색이 포함될 수 있으므로 수치만으로 AI 인용을 단정하지 않습니다.

## 배포 뒤 검색 수집 요청

- 네이버에 알릴 때는 `pnpm indexnow:submit -- YYYY-MM-DD`를 사용합니다. [제출 스크립트](../scripts/submit-indexnow.mjs)가 운영 사이트맵에서 기준일을 포함해 바뀐 URL만 [IndexNow](https://www.indexnow.org/documentation)로 보냅니다. `public/`의 소유 확인용 키 파일이 필요합니다. 200·202는 접수 응답입니다.
- Google에는 사이트맵과 실제 변경일을 제공합니다. 급한 정규 주소는 Search Console의 URL 검사에서 수집을 요청하고 이후 색인 상태를 확인합니다. 대체 주소, 정상 리다이렉트, 폐기 주소는 용도에 맞게 유지합니다.

## 공급자와 키 관리

[analytics-config.server.ts](../src/features/analytics/apis/analytics-config.server.ts)가 환경변수를 검증합니다. 잘못된 공급자·측정 ID·SDK 설정은 운영 빌드에서 오류를 냅니다. 측정 ID가 비어 있으면 GA4와 해당 동의 UI가 빠집니다.

| 환경변수 | 용도 |
|---|---|
| `ANALYTICS_PROVIDERS` | 서버에서 `ga4,vercel`을 기본으로 사용합니다. 한 공급자나 `none`도 가능합니다. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | 운영 웹 스트림의 공개 ID |
| `VERCEL_ENV`, `VERCEL` | 운영 환경과 Vercel 프로젝트 판정 |
| `NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG` | 검증한 공개 SDK 설정 JSON |
| `NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH` | 같은 출처에 속하는 SDK 경로 |

인증 토큰이나 서버 전용 키를 `NEXT_PUBLIC_*` 또는 Client Props에 넣지 않습니다.

## 검증

`pnpm test src/features/analytics`로 스키마·동의 전이·URL 필터를 확인합니다. 프로덕션용 테스트 빌드 후 `pnpm test:browser tests/browser/analytics.spec.ts`로 모의 Google·Vercel 스크립트에서 동의 순서, DNT/GPC, 초대 정보 제거, 경로 이탈과 재진입을 확인합니다. 운영 DebugView에서 `?analytics_debug=1`을 쓰면 실제 테스트 트래픽이 발생합니다. 파라미터 자체는 전송 URL에서 제외됩니다.

운영 설정을 바꿀 때는 [GA4 페이지뷰](https://developers.google.com/analytics/devguides/collection/ga4/views), [SPA 측정](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications), [Consent Mode](https://developers.google.com/tag-platform/security/guides/consent), [Vercel URL 정리](https://vercel.com/docs/analytics/redacting-sensitive-data)를 확인합니다.
