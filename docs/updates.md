# 앱 출시와 서비스 개선 기록

기록은 [patch-notes.ts](../src/features/updates/data/patch-notes.ts)에 한국어와 영어를 함께 작성합니다. 내부 리팩터링과 검사 도구 변경은 공개 기록에서 뺍니다.

## 기록 선택

| 상태 | 기록 위치 | 날짜와 공개 범위 |
|---|---|---|
| 심사 중 | `reviewSubmissions` | 제출일과 한영 요약만 씁니다. 홈과 앱 구조화 데이터는 공개 버전을 유지합니다. |
| 두 스토어에 공개 | `releaseNotes` 맨 앞 | 심사 항목을 지우고 실제 버전·출시일·`summary`·`storeNotes`·`categories`를 작성합니다. |
| 설치 없이 적용한 사용자 기능 | `serviceUpdates` | 운영 반영을 확인한 뒤 적용일과 고유 ID를 적습니다. 버전과 스토어 문안은 넣지 않습니다. |
| 기존 문구 수정 | `PATCH_NOTES_EDITED_AT` | 편집일만 갱신하고 기존 출시일과 적용일은 보존합니다. |

[UpdatePolicy](../src/features/updates/domains/update.model.ts)의 `toTimeline`이 앱 출시와 서비스 개선을 날짜순으로 합칩니다. `archive`는 최근 네 건을 한 번씩 보여 주고 나머지를 월별로 묶습니다. 접힌 기록도 초기 HTML에 포함합니다. 최신 앱 표시는 서비스 개선의 위치와 무관합니다. 이미 배포한 `#release-1-11-0` 같은 앵커는 바꾸지 않습니다.

## 버전 소개 페이지

사용자가 화면을 보며 익힐 만한 변화가 있을 때 별도 소개를 만듭니다.

1. [release-highlights.ts](../src/features/updates/data/release-highlights.ts)에 공개된 버전, 슬러그, 실제 캡처, 한영 설명과 편집일 `updatedAt`을 추가합니다. [release-highlight-paths.ts](../src/features/updates/data/release-highlight-paths.ts)에 `/patch-notes/2-0-0` 형식의 주소를 최신순으로 등록합니다.
2. [release-screens.ts](../src/features/updates/data/release-screens.ts)에 기기 종류와 실제 크기를 기록합니다. `public/app-assets/releases/{ko|en}/`에 WebP를 넣습니다. 일반 화면은 640px, iPad·펼친 Duo는 1280px가 기준입니다. 눈에 보이는 개인 정보와 개발 UI를 제거하고 `pnpm images:generate`로 파생 파일을 갱신합니다.
3. [ReleaseHighlightPolicy](../src/features/updates/domains/release-highlight.model.ts)가 버전과 글을 연결하고 이전·다음 글과 미리보기를 선택합니다. 홈의 소식과 달력 설명은 [LandingPage](../src/features/landing/pages/landing-page.tsx)의 `FEATURED_RELEASE_PATH`로 연결합니다. 소식의 문구와 대상 버전을 함께 검토합니다.
4. 바뀐 기능의 가이드·기능 소개·홈과 캡처를 확인합니다. 현재 요금제는 프리미엄 가이드의 `comparison`에서 관리하고, 과거 버전 소개에는 해당 출시 당시의 한도를 유지합니다. 다른 페이지가 사용하는 예전 캡처는 남깁니다.

## 스토어 문안

`UpdatePolicy.formatStoreNotes`는 현재 언어의 한 줄 소개, 빈 줄, `- `로 시작하는 항목을 만듭니다. 최신 앱의 요약 복사 버튼이 같은 문안을 사용합니다. 버전·날짜·화면 제목은 제외합니다. 자동 복사가 막히면 선택 가능한 문안을 보여 줍니다.

- [Google Play의 언어별 500자](https://support.google.com/googleplay/android-developer/answer/9859348?hl=en)와 [App Store의 업데이트 설명 한도](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information)를 고려해 한영 각각 공백과 줄바꿈을 포함한 500자 이내로 씁니다. 자동으로 자르지 않습니다.
- 한국어는 해요체로 사용자에게 달라진 점을 먼저 씁니다. 한 줄 소개는 45자 안팎, 상세 항목은 한두 문장으로 70자 안팎이 기준입니다. 스토어 문안은 3~5줄로 추립니다. 숫자·조건·기기·메뉴 경로를 남기고, 화면 이름은 출시 당시 표기를 사용합니다.
- 영어는 `We` 없이 짧게 쓰고 수정 사항은 `Fixed …`로 시작합니다. `to-dos`, `notes`, `checklist items`, `AI suggestions` 표기를 유지합니다. 데이터에 줄바꿈 없는 공백을 넣지 않습니다. 화면의 `keepPhrasesTogether`가 숫자와 단위를 묶습니다.

## 법적 문서

[한영 Markdown](../src/content/legal/) 쌍과 [legal-documents.ts](../src/features/legal/data/legal-documents.ts)의 `updatedAt`을 함께 확인합니다. 문체 수정으로 시행일을 바꾸지 않습니다. `LegalDocumentPolicy.parse`가 `##` 제목마다 조항을 나눕니다. 개인정보처리방침의 `{#overseas-transfer}`처럼 앱이 직접 여는 고정 앵커는 한영에서 같은 값을 유지합니다.

## 검증

[기록 검사](../src/features/updates/data/patch-notes.test.ts)와 해당 기능의 테스트에서 날짜·한영 누락·키 중복·문자 수를 확인합니다. 글꼴 글자 범위가 달라졌다면 [폰트 안내](../public/fonts/README.md)를 따릅니다. 소개 페이지는 빌드 HTML·사이트맵·RSS·`llms.txt`, 복사 동작은 성공·수동 선택·키보드 접근을 확인합니다. 실행 명령은 [기여와 배포](contributing.md#검사-명령)에 있습니다.
