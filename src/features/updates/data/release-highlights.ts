import type { ReleaseHighlightContent } from '../domains/release-highlight.model.ts';
import { V2_RELEASED_ON } from './patch-notes.ts';

/**
 * 큰 앱 업데이트를 실제 화면으로 소개하는 /patch-notes/{slug} 페이지. 출시 기록(patch-notes.ts의 releaseNotes)과
 * 같은 버전에만 만든다. 한도 숫자는 스토어 문안(docs/releases/{버전}/store-listing.md)의 공식 값만 쓴다.
 * updatedAt은 이 페이지 내용을 실제로 고친 날이며 사이트맵이 쓴다.
 */
export const releaseHighlights = [
  {
    version: '2.0.0',
    slug: '2-0-0',
    path: '/patch-notes/2-0-0',
    updatedAt: V2_RELEASED_ON,
    title: { ko: '끝낸 하루가 실타래로 감겨요', en: 'Your finished days wind into yarn' },
    metaTitle: {
      ko: '아이두 2.0.0 업데이트: 새 디자인, 실타래 달력, 위젯, 말로 할 일 만들기',
      en: 'Aido 2.0.0: New design, yarn calendar, widgets and voice to-dos',
    },
    description: {
      ko: '할 일 앱 아이두의 모든 화면이 새로워졌어요. 고양이에게 말해 할 일을 적고, 끝낸 날은 연간 달력과 위젯에서 한눈에 보세요.',
      en: 'Every screen in Aido has a new design. Talk to the cat to add to-dos, and see your finished days on a yearly calendar and on widgets.',
    },
    sections: [
      {
        id: 'design',
        icon: 'palette',
        navLabel: { ko: '새 디자인', en: 'New design' },
        title: { ko: '할 일만 또렷하게 보여요', en: 'Your to-dos, front and center' },
        body: {
          ko: '흰 바탕에 할 일과 고양이만 남겼어요. 탭도 할 일과 마이, 두 개로 줄었어요.',
          en: 'Just your to-dos and a cat on a clean white page. And only two tabs: To-dos and Me.',
        },
        points: { ko: [], en: [] },
        screens: [
          {
            key: 'v2-home',
            alt: {
              ko: '주간 달력의 실타래와 카테고리별 할 일, 오른쪽 아래 고양이가 보이는 새 할 일 화면',
              en: 'New To-dos screen with yarn on the weekly calendar, to-dos by category and a cat in the corner',
            },
            caption: { ko: '새 할 일 화면', en: 'The new To-dos screen' },
          },
        ],
      },
      {
        id: 'speak',
        icon: 'mic',
        navLabel: { ko: '말로 적기', en: 'Voice' },
        title: { ko: '고양이를 누르고 말해요', en: 'Tap the cat and talk' },
        body: {
          ko: '생각나는 일을 한꺼번에 말해도 하나씩 나눠요. 날짜와 시간, 카테고리까지 채워요.',
          en: 'Say everything at once and Aido splits it up. Dates, times and categories fill in.',
        },
        points: { ko: ['말할 수 없는 곳에서는 글로 적어요.'], en: ['Can’t talk? Type instead.'] },
        screens: [
          {
            key: 'v2-speak-listening',
            alt: {
              ko: '고양이 말풍선에 말한 내용이 글자로 나타난 화면',
              en: 'The cat’s speech bubble showing the words being said',
            },
            caption: { ko: '말하면 바로 글자로 보여요', en: 'See your words as you talk' },
          },
          {
            key: 'v2-speak-review',
            alt: {
              ko: '말한 내용에서 찾은 할 일 세 개를 날짜·카테고리와 함께 고르는 화면',
              en: 'Three to-dos found from speech with dates and categories to choose from',
            },
            caption: { ko: '필요한 것만 골라 추가해요', en: 'Add only the ones you want' },
          },
        ],
      },
      {
        id: 'record',
        icon: 'audio-lines',
        navLabel: { ko: '녹음', en: 'Recording' },
        title: { ko: '회의는 길게 눌러 녹음해요', en: 'Press and hold to record a meeting' },
        body: {
          ko: '끝나면 요약과 핵심, 할 일로 정리해요. 정리하는 동안 화면을 닫아도 다 되면 알려 줘요.',
          en: 'You get a summary, key points and to-dos. Close the screen if you like, and Aido tells you when it’s ready.',
        },
        points: {
          ko: ['소리 파일은 녹음한 휴대폰에만 있어요.'],
          en: ['Audio files stay on the phone you recorded with.'],
        },
        screens: [
          {
            key: 'v2-recording-summary',
            alt: {
              ko: '신제품 회의 녹음의 요약과 핵심이 보이는 화면',
              en: 'Summary and key points from a new product meeting',
            },
            caption: { ko: '요약과 핵심', en: 'Summary and key points' },
          },
          {
            key: 'v2-recording-todos',
            alt: {
              ko: '녹음에서 찾은 할 일 두 개에 날짜가 채워진 화면',
              en: 'Two to-dos found in a recording with dates filled in',
            },
            caption: { ko: '회의에서 나온 할 일', en: 'To-dos from the meeting' },
          },
        ],
      },
      {
        id: 'calendar',
        icon: 'calendar-days',
        navLabel: { ko: '실타래 달력', en: 'Yarn calendar' },
        title: { ko: '한 해를 한눈에 봐요', en: 'See your whole year' },
        body: {
          ko: '할 일을 끝내면 그날에 카테고리 색 실이 감겨요. ‘년’을 누르면 열두 달이 한 화면에 모여요.',
          en: 'Finish a to-do and its category color winds onto that day. Tap Y to see all twelve months together.',
        },
        points: {
          ko: ['달마다 할 일을 모두 끝낸 날이 며칠인지 보여요.'],
          en: ['Each month shows how many days you cleared.'],
        },
        screens: [
          {
            key: 'v2-calendar-year',
            alt: {
              ko: '2026년 열두 달과 달마다 할 일을 모두 끝낸 날 수가 보이는 연간 달력',
              en: 'Yearly calendar for 2026 with the number of days cleared each month',
            },
            caption: { ko: '2026년 한 해', en: 'All of 2026' },
          },
        ],
      },
      {
        id: 'widgets',
        icon: 'widgets',
        navLabel: { ko: '위젯', en: 'Widgets' },
        title: { ko: '앱을 열지 않아도 보여요', en: 'See it without opening the app' },
        body: {
          ko: '달력, 오늘 할 일, 올해. 세 가지 위젯을 홈 화면에 둘 수 있어요.',
          en: 'Calendar, Today and This year. Put any of the three on your home screen.',
        },
        points: {
          ko: [
            'iPhone에서는 오늘 할 일과 달력을 잠금 화면에도 둬요.',
            'Android에서 쓰던 위젯은 사라져요. 홈 화면에 다시 추가해주세요.',
          ],
          en: [
            'On iPhone, Today and Calendar work on the Lock Screen too.',
            'On Android, widgets you added before are removed. Please add them again.',
          ],
        },
        screens: [
          {
            key: 'v2-widget-home',
            alt: {
              ko: 'Android 홈 화면에 놓은 아이두 오늘 할 일·올해·달력 위젯',
              en: 'Android home screen with Aido’s Today, This year and Calendar widgets',
            },
            caption: { ko: 'Android 홈 화면', en: 'Android home screen' },
          },
        ],
      },
      {
        id: 'carry-over',
        icon: 'calendar',
        navLabel: { ko: '어제 남은 일', en: 'Leftovers' },
        title: { ko: '어제 못 끝낸 일은 오늘로 옮겨요', en: 'Move yesterday’s leftovers to today' },
        body: {
          ko: '어제 할 일이 남아 있으면 할 일 화면에서 알려 줘요. ‘가져오기’를 누르면 한 번에 오늘로 와요.',
          en: 'If something is left from yesterday, To-dos lets you know. Tap Move to bring it all to today.',
        },
        points: { ko: [], en: [] },
        screens: [],
      },
      {
        id: 'badges',
        icon: 'cat',
        navLabel: { ko: '고양이 배지', en: 'Cat badges' },
        title: { ko: '꾸준히 하면 고양이가 찾아와요', en: 'Keep going and meet the cats' },
        body: {
          ko: '할 일 하나만 끝내도 월요일에 첫 고양이를 만나요. 고양이는 모두 아홉 마리예요.',
          en: 'Finish just one to-do and meet the first cat on Monday. There are nine in all.',
        },
        points: { ko: [], en: [] },
        screens: [
          {
            key: 'v2-cat-badges',
            alt: {
              ko: '고양이 배지 아홉 개 중 다섯 개를 모은 달성 배지 화면',
              en: 'Badges screen with 5 of 9 cat badges collected',
            },
            caption: { ko: '마이 > 달성 배지', en: 'Me > Achievement badges' },
          },
        ],
      },
      {
        id: 'friends',
        icon: 'friends',
        navLabel: { ko: '친구', en: 'Friends' },
        title: { ko: '친구의 하루에 한마디 남겨요', en: 'Leave a word on a friend’s day' },
        body: {
          ko: '할 일 옆 발바닥을 누르면 콕, 말풍선을 누르면 댓글이에요. 마음에 드는 댓글은 두 번 눌러 하트를 남겨요.',
          en: 'Tap the paw to nudge, or the speech bubble to comment. Double-tap a comment to leave a heart.',
        },
        points: {
          ko: ['답글은 원래 댓글과 실로 이어져요.'],
          en: ['Replies are tied to the original comment with yarn.'],
        },
        screens: [
          {
            key: 'v2-friend-day',
            alt: {
              ko: '친구의 할 일과 콕 찌르기 안내가 보이는 화면',
              en: 'A friend’s to-dos with a prompt to send a nudge',
            },
            caption: { ko: '친구의 하루', en: 'A friend’s day' },
          },
          {
            key: 'v2-comments',
            alt: {
              ko: '여행 준비 할 일에 친구들의 댓글과 하트가 달린 화면',
              en: 'Comments and hearts from friends on a trip to-do',
            },
            caption: { ko: '댓글과 하트', en: 'Comments and hearts' },
          },
        ],
      },
      {
        id: 'weather',
        icon: 'weather',
        navLabel: { ko: '날씨', en: 'Weather' },
        title: { ko: '비와 겹치는 할 일을 먼저 알려 줘요', en: 'Know when rain overlaps a to-do' },
        body: {
          ko: '오늘 할 일마다 그 시간의 날씨가 보여요. 비가 오면 비가 덜 오는 시간으로 바로 옮겨요.',
          en: 'Each of today’s to-dos shows the weather at that time. If it’s raining, move it to a time with less rain.',
        },
        points: { ko: [], en: [] },
        screens: [
          {
            key: 'v2-weather-rain',
            alt: {
              ko: '비와 겹치는 할 일과 시간을 옮기는 버튼이 보이는 날씨 화면',
              en: 'Weather screen with a to-do that overlaps with rain and a button to move it',
            },
            caption: { ko: '비 오는 날', en: 'On a rainy day' },
          },
        ],
      },
      {
        id: 'big-screens',
        icon: 'tablet',
        navLabel: { ko: 'iPad·iPhone Duo', en: 'iPad and iPhone Duo' },
        title: { ko: '넓은 화면에서는 나란히 봐요', en: 'Side by side on bigger screens' },
        body: {
          ko: 'iPad와 펼친 iPhone Duo에서는 목록과 상세가 함께 보여요.',
          en: 'On iPad and an unfolded iPhone Duo, the list and details sit next to each other.',
        },
        points: { ko: [], en: [] },
        screens: [
          {
            key: 'v2-ipad',
            alt: {
              ko: 'iPad 왼쪽에 할 일 목록, 오른쪽에 상세가 보이는 화면',
              en: 'iPad with the to-do list on the left and details on the right',
            },
            caption: { ko: 'iPad', en: 'iPad' },
          },
          {
            key: 'v2-duo',
            alt: {
              ko: '펼친 iPhone Duo 왼쪽에 친구의 할 일, 오른쪽에 댓글이 보이는 화면',
              en: 'Unfolded iPhone Duo with a friend’s to-dos on the left and comments on the right',
            },
            caption: { ko: 'iPhone Duo', en: 'iPhone Duo' },
          },
        ],
      },
    ],
    plans: {
      navLabel: { ko: '이용 범위', en: 'Availability' },
      title: { ko: '무료로 어디까지 쓸 수 있나요?', en: 'What’s free?' },
      rows: [
        {
          label: { ko: '실타래 달력·위젯·고양이 배지', en: 'Yarn calendar, widgets, cat badges' },
          free: { ko: '제한 없이', en: 'No limit' },
          premium: { ko: '제한 없이', en: 'No limit' },
        },
        {
          label: { ko: '말로 할 일 만들기', en: 'Voice to-dos' },
          free: { ko: '월 10번', en: '10 a month' },
          premium: { ko: '월 1,000번', en: '1,000 a month' },
        },
        {
          label: { ko: '녹음 정리', en: 'Recording summaries' },
          free: { ko: '월 3번, 한 번에 3분', en: '3 a month, 3 min each' },
          premium: { ko: '월 100번, 한 번에 30분', en: '100 a month, 30 min each' },
        },
        {
          label: { ko: 'AI 리포트', en: 'AI reports' },
          free: { ko: '첫 주간 리포트 1번', en: 'First weekly report' },
          premium: { ko: '매주·매월', en: 'Every week and month' },
        },
      ],
      note: {
        ko: '메모 탭은 없어졌지만 쓰던 메모는 그대로 있어요. 마이 > 메모 내보내기에서 글로 내보낼 수 있어요.',
        en: 'The Memos tab is gone, but your memos are safe. Save them as text in Me > Export memos.',
      },
      screen: {
        key: 'v2-first-report',
        alt: {
          ko: '주간 달성률과 다음 주에 해 볼 일이 보이는 AI 리포트',
          en: 'AI report with the week’s completion rate and a tip for next week',
        },
        caption: { ko: '첫 AI 주간 리포트는 무료예요', en: 'Your first weekly AI report is free' },
      },
    },
  },
  {
    version: '1.19.0',
    slug: '1-19-0',
    path: '/patch-notes/1-19-0',
    updatedAt: '2026-12-26',
    title: {
      ko: '글로 쓰면 날짜가 채워지고, 검색으로 바로 찾아요',
      en: 'Type a date in the title, find any to-do with search',
    },
    metaTitle: {
      ko: '아이두 1.19.0 업데이트: 날짜 자동 입력, 하위 할 일, 할 일 검색',
      en: 'Aido 1.19.0: Natural language dates, subtasks and to-do search',
    },
    description: {
      ko: '할 일 관리 앱 아이두에서 ‘내일 오후 3시 치과 예약’이라고 쓰면 날짜와 시간이 채워져요. 하위 할 일을 한 번에 적고, 지난 할 일을 검색하고, 실수로 지운 할 일은 되돌려 보세요.',
      en: 'Write “Dentist tomorrow at 3pm” in Aido and the date and time fill in. Add subtasks as you write, search past to-dos, paste a list and undo a delete.',
    },
    sections: [
      {
        id: 'written-date',
        icon: 'highlighter',
        navLabel: { ko: '글로 쓴 날짜', en: 'Written dates' },
        title: {
          ko: '‘내일 오후 3시 치과 예약’이라고 쓰면 끝이에요',
          en: 'Type “Dentist tomorrow at 3pm” and you’re done',
        },
        body: {
          ko: '제목에 쓴 날짜와 시간을 아이두가 읽어 칸을 채워요. 읽은 글자는 형광펜으로 표시하고, 저장한 제목에는 ‘치과 예약’만 남아요.',
          en: 'Aido reads the date and time in your title and fills them in. The words it picked up are highlighted, and the saved title is simply “Dentist”.',
        },
        points: {
          ko: [
            '‘모레’, ‘글피’, ‘다음 주 금요일’, ‘12월 25일’, ‘매주 월요일’처럼 평소 쓰는 말로 적어요.',
            '원한 날짜가 아니면 아래 날짜나 시간을 눌러 직접 골라요.',
            '한국어·영어·일본어로 쓴 날짜를 읽고, AI 사용 횟수는 줄지 않아요.',
          ],
          en: [
            'Write it the way you’d say it: “next Friday”, “Dec 25” or “every Monday”.',
            'Not the date you meant? Tap the date or time below the title and pick another.',
            'It reads dates in English, Korean and Japanese, and never counts toward your AI limit.',
          ],
        },
        screens: [
          {
            key: 'todo-written-date',
            alt: {
              ko: '‘내일 오후 3시 치과 예약’에서 ‘내일 오후 3시’가 형광펜으로 칠해지고 날짜와 시간이 채워진 할 일 작성 화면',
              en: 'New to-do “Dentist tomorrow at 3pm” with the date words highlighted and Tomorrow, 3:00 PM filled in',
            },
            caption: {
              ko: '읽은 글자는 형광펜, 날짜와 시간은 바로 아래에.',
              en: 'Highlighted words turn into a date and time.',
            },
          },
        ],
      },
      {
        id: 'subtasks',
        icon: 'list-checks',
        navLabel: { ko: '하위 할 일', en: 'Subtasks' },
        title: {
          ko: '토요일 제주 여행 짐 싸기, 챙길 것까지 한 번에',
          en: 'Pack for Jeju on Saturday, checklist included',
        },
        body: {
          ko: '할 일을 쓸 때 ‘더 보기’에서 하위 할 일을 고르고 챙길 것을 한 줄씩 적어요. 저장하면 토요일 목록에 그대로 담겨요.',
          en: 'While adding a to-do, tap More, choose Subtasks and write what you need line by line. Save it and everything lands on Saturday’s list.',
        },
        points: {
          ko: [
            '키보드의 다음 버튼을 누르면 새 줄이 생기고, 최대 20개까지 적어요.',
            '다른 날짜에 추가하면 알려 주는 메시지의 ‘보기’를 눌러 그날 목록으로 바로 가요.',
          ],
          en: [
            'Press Next on the keyboard for a new line, up to 20 subtasks.',
            'Added it to another day? Tap View in the message to jump to that day’s list.',
          ],
        },
        screens: [
          {
            key: 'todo-subtasks',
            alt: {
              ko: '‘토요일 제주 여행 짐 싸기’ 아래에 충전기 챙기기, 필름 카메라 챙기기, 두부 펫시터 연락하기를 하위 할 일로 적은 작성 화면',
              en: 'New to-do “Pack for Jeju on Saturday” with phone charger, film camera and call the pet sitter as subtasks',
            },
            caption: {
              ko: '‘토요일’을 쓰면 12월 26일이 채워져요.',
              en: '“On Saturday” becomes Dec 26.',
            },
          },
          {
            key: 'todo-added',
            alt: {
              ko: '할 일 화면 위에 ‘12월 26일에 추가했어요’ 메시지와 보기 버튼이 나타난 화면',
              en: 'To-dos screen showing the message “Added to Dec 26” with a View button',
            },
            caption: {
              ko: '추가한 날짜를 확인하고 ‘보기’를 눌러요.',
              en: 'Check the date, then tap View.',
            },
          },
          {
            key: 'todo-saturday',
            alt: {
              ko: '12월 26일 토요일 목록에 제주 여행 짐 싸기와 하위 할 일 세 개가 보이는 할 일 화면',
              en: 'Saturday, Dec 26 list showing Pack for Jeju with its three subtasks',
            },
            caption: {
              ko: '토요일 목록에 챙길 것까지 담겼어요.',
              en: 'It’s all on Saturday’s list.',
            },
          },
        ],
      },
      {
        id: 'search',
        icon: 'search',
        navLabel: { ko: '할 일 검색', en: 'Search' },
        title: {
          ko: '‘그 회의가 언제였지?’ 검색하면 바로 나와요',
          en: 'When was that meeting? Just search',
        },
        body: {
          ko: '할 일 화면 위의 돋보기를 누르고 제목에 들어간 말을 적어요. 앞으로 할 일부터 지난 할 일, 완료한 할 일까지 날짜와 카테고리를 함께 보여줘요.',
          en: 'Tap the magnifying glass at the top of To-dos and type a word from the title. You’ll see upcoming, past and completed to-dos with their dates and categories.',
        },
        points: {
          ko: [
            '찾은 할 일을 누르면 상세 화면이 열리고, 목록에서 바로 완료할 수도 있어요.',
            '최근 검색어가 남아 다시 찾기 쉽고, 하나씩 또는 모두 지울 수 있어요.',
          ],
          en: [
            'Tap a result to open it, or check it off right from the list.',
            'Recent searches are saved for next time. Remove them one by one or all at once.',
          ],
        },
        screens: [
          {
            key: 'todo-search',
            alt: {
              ko: '‘회의’를 검색해 팀 회의 자료 보내기와 완료한 회의 할 일들이 날짜·카테고리와 함께 나온 검색 화면',
              en: 'Search results for “meeting” listing an upcoming to-do and completed ones with dates and categories',
            },
            caption: {
              ko: '지난 할 일과 완료한 할 일도 찾아요.',
              en: 'Past and completed to-dos show up too.',
            },
          },
        ],
      },
      {
        id: 'paste-undo',
        icon: 'clipboard',
        navLabel: { ko: '붙여넣기·되돌리기', en: 'Paste and undo' },
        title: {
          ko: '여러 개는 한 번에, 실수는 되돌리기',
          en: 'Add several at once, undo a slip',
        },
        body: {
          ko: '메모장이나 채팅에 적어 둔 목록을 복사해 붙여 넣으면 한 줄이 할 일 하나가 돼요. 실수로 지운 할 일은 바로 되돌려요.',
          en: 'Copy a list from your notes or a chat and paste it. Each line becomes its own to-do. Deleted one by mistake? Undo it right away.',
        },
        points: {
          ko: [
            '붙여 넣기 전에 몇 개를 만들지 먼저 물어보고, 한 번에 10개까지 만들어요.',
            '할 일을 지우거나 날짜를 옮기면 화면 위에 ‘되돌리기’가 잠시 나타나요.',
          ],
          en: [
            'Aido asks before adding them, up to 10 to-dos at a time.',
            'Delete a to-do or move its date and Undo appears at the top for a moment.',
          ],
        },
        screens: [
          {
            key: 'todo-paste',
            alt: {
              ko: '여러 줄을 붙여 넣자 ‘할 일 4개로 만들까요?’라고 묻는 확인 창',
              en: 'Dialog asking “Add as 4 to-dos?” after pasting several lines',
            },
            caption: {
              ko: '한 줄에 하나씩 만들어요.',
              en: 'One to-do per line.',
            },
          },
          {
            key: 'todo-undo',
            alt: {
              ko: '할 일을 지운 뒤 화면 위에 ‘할 일을 삭제했어요’ 메시지와 되돌리기 버튼이 보이는 화면',
              en: 'To-dos screen showing “Deleted your to-do” with an Undo button',
            },
            caption: {
              ko: '지운 할 일을 바로 되돌려요.',
              en: 'Bring back a deleted to-do.',
            },
          },
        ],
      },
    ],
    plans: {
      navLabel: { ko: '이용 범위', en: 'Availability' },
      title: {
        ko: '이번 새 기능은 모두 무료예요',
        en: 'Everything new here is free',
      },
      rows: [
        {
          label: { ko: '글로 쓴 날짜', en: 'Written dates' },
          free: { ko: '제한 없이', en: 'No limit' },
          premium: { ko: '제한 없이', en: 'No limit' },
        },
        {
          label: { ko: '하위 할 일', en: 'Subtasks' },
          free: { ko: '할 일마다 20개', en: '20 per to-do' },
          premium: { ko: '할 일마다 20개', en: '20 per to-do' },
        },
        {
          label: { ko: '할 일 검색', en: 'Search' },
          free: { ko: '제한 없이', en: 'No limit' },
          premium: { ko: '제한 없이', en: 'No limit' },
        },
        {
          label: { ko: '여러 줄 붙여넣기', en: 'Paste a list' },
          free: { ko: '한 번에 10개', en: '10 at a time' },
          premium: { ko: '한 번에 10개', en: '10 at a time' },
        },
      ],
      note: {
        ko: '글로 쓴 날짜는 AI를 쓰지 않아 사용 횟수가 줄지 않아요. 말로 할 일 만들기와 AI로 할 일 나누기에는 AI 사용 한도가 있어요.',
        en: 'Written dates don’t use AI, so they never count toward your limit. Speaking to add to-dos and splitting notes with AI do have usage limits.',
      },
      screen: {
        key: 'todo-duplicate',
        alt: {
          ko: '할 일 메뉴에 수정하기, 날짜 변경, 하나 더 만들기, 삭제하기가 보이는 화면',
          en: 'To-do menu with Edit, Change date, Make another and Delete',
        },
        caption: {
          ko: '비슷한 할 일은 ‘하나 더 만들기’로 만들어요.',
          en: 'Choose Make another for a similar to-do.',
        },
      },
    },
  },
  {
    version: '1.18.0',
    slug: '1-18-0',
    path: '/patch-notes/1-18-0',
    updatedAt: '2026-12-26',
    title: {
      ko: '먼저 할 일에 깃발을 달고, 알림을 받을 때를 골라요',
      en: 'Flag what matters and choose when to get a reminder',
    },
    metaTitle: {
      ko: '아이두 1.18.0 업데이트: 할 일 우선순위와 미리 알림 설정',
      en: 'Aido 1.18.0: Set priorities and reminders for each to-do',
    },
    description: {
      ko: '오전 9시 회의 전에 자료를 보내야 하나요? 깃발로 중요한 일을 표시하고, 자료를 챙길 때와 회의에 들어갈 때 한 번씩 알림을 받아 보세요.',
      en: 'Have a meeting at 9 AM? Flag it as a priority and set two reminders, one to get your notes ready and another to join the call.',
    },
    sections: [
      {
        id: 'priority',
        icon: 'tags',
        navLabel: { ko: '우선순위', en: 'Priority' },
        title: {
          ko: '목록 순서는 그대로, 중요한 일은 눈에 띄게',
          en: 'Mark a priority without reordering your list',
        },
        body: {
          ko: '할 일을 추가하거나 수정할 때 ‘더 보기’에서 ‘우선순위’를 눌러요. P1 높음, P2 보통, P3 낮음 중 하나를 고르고 ‘확인’을 누른 뒤 할 일을 저장해요.',
          en: 'When adding or editing a to-do, tap More, then Priority. Choose P1 High, P2 Medium or P3 Low, tap OK, then save the to-do.',
        },
        points: {
          ko: [
            '체크박스 색과 P1·P2·P3 표시를 함께 보면 먼저 할 일을 찾기 쉬워요.',
            '표시를 지우려면 깃발을 다시 눌러 ‘우선순위 없음’을 골라요.',
          ],
          en: [
            'Look for the checkbox color and the P1, P2 or P3 label to see what to tackle first.',
            'To remove the flag, tap it again and choose No priority.',
          ],
        },
        screens: [
          {
            key: 'todo-priority',
            alt: {
              ko: '우선순위 없음과 세 단계의 깃발 중 P1 높음이 선택된 화면',
              en: 'Priority picker with P1 High selected above P2 Medium and P3 Low',
            },
            caption: {
              ko: '먼저 할 일에 P1 깃발을 달아요.',
              en: 'Choose P1 for the to-do you want to tackle first.',
            },
          },
        ],
      },
      {
        id: 'reminders',
        icon: 'bell',
        navLabel: { ko: '미리 알림', en: 'Reminders' },
        title: {
          ko: '할 일은 오전 9시, 알림은 8시 45분과 8시 50분',
          en: 'One meeting at 9 AM, two reminders at 8:45 and 8:50',
        },
        body: {
          ko: '먼저 할 일의 시작 시간을 정해요. 그다음 ‘미리 알림’을 눌러 알림을 받을 시각을 골라요. 오전 9시 할 일에는 오전 7시부터 8시 59분까지 서로 다른 시각을 두 개까지 정할 수 있어요.',
          en: 'Set the time of the to-do first. Then tap Reminders and choose up to two different times, from 2 hours to 1 minute before it starts. For a 9 AM meeting, that’s 7:00 to 8:59 AM.',
        },
        points: {
          ko: [
            '기본 알림은 1시간 전과 10분 전이에요. 바꾸려면 목록에서 시각을 눌러요. 하나만 받으려면 다른 알림 옆의 ×를 눌러요.',
            '회의를 오전 10시로 미루면 알림도 오전 9시 45분과 9시 50분으로 옮겨져요. 시작 15분 전과 10분 전이라는 간격은 그대로예요.',
            '시간만 남기려면 ‘알림 모두 끄기’를 눌러요. 다시 1시간 전과 10분 전에 받으려면 ‘기본 알림 복원’을 눌러요.',
          ],
          en: [
            'The defaults are 1 hour and 10 minutes before the start. Tap a time to change it, or tap × to remove just that reminder.',
            'Move the meeting to 10 AM and your reminders move to 9:45 and 9:50 AM. You still get 15 minutes and 10 minutes of notice.',
            'To keep the scheduled time without alerts, tap Turn off reminders. Tap Restore defaults to go back to the original two reminders.',
          ],
        },
        screens: [
          {
            key: 'todo-time',
            alt: {
              ko: '오전 9시로 지정한 할 일 시간 아래에 두 알림 시각이 보이는 화면',
              en: 'Task time set to 9 AM with two reminder times shown below',
            },
            caption: {
              ko: '시간을 지정하면 ‘미리 알림’이 보여요.',
              en: 'Set a task time to see Reminders.',
            },
          },
          {
            key: 'todo-reminder',
            alt: {
              ko: '오전 8시 45분과 8시 50분 미리 알림 중 첫 번째 시각을 조절하는 화면',
              en: 'Time picker editing the first of two reminders at 8:45 and 8:50 AM',
            },
            caption: {
              ko: '시각을 고르면 몇 분 전인지 함께 보여요.',
              en: 'Each time shows how long before the to-do it is.',
            },
          },
        ],
      },
    ],
    plans: {
      navLabel: { ko: '이용 범위', en: 'Availability' },
      title: {
        ko: '할 일별 우선순위와 미리 알림은 무료예요',
        en: 'Priorities and per-to-do reminders are free',
      },
      rows: [
        {
          label: { ko: '우선순위', en: 'Priority' },
          free: { ko: 'P1·P2·P3', en: 'P1, P2, P3' },
          premium: { ko: 'P1·P2·P3', en: 'P1, P2, P3' },
        },
        {
          label: { ko: '할 일별 미리 알림', en: 'Reminders per to-do' },
          free: { ko: '최대 2개', en: 'Up to 2' },
          premium: { ko: '최대 2개', en: 'Up to 2' },
        },
        {
          label: { ko: '아침·저녁 리마인드', en: 'Daily reminders' },
          free: { ko: '오전 8시·오후 7시', en: '8 AM and 7 PM' },
          premium: { ko: '원하는 시간', en: 'Your choice' },
        },
      ],
      note: {
        ko: '종일 할 일에는 미리 알림이 없어요. 알림을 받으려면 기기와 아이두에서 푸시 알림을 켜 주세요. 이미 지난 시각의 알림은 건너뛰어요.',
        en: 'All-day to-dos have no reminders. Turn on notifications on your device and in Aido to receive alerts. Aido skips reminders for times that have already passed.',
      },
      screen: {
        key: 'todo-reminder-list',
        alt: {
          ko: '미리 알림 목록에 표시된 두 시각과 기본 알림 복원, 알림 모두 끄기 버튼',
          en: 'Two reminder times with Restore defaults and Turn off reminders below',
        },
        caption: {
          ko: '이 할 일의 알림만 바꿀 수 있어요.',
          en: 'Changes here apply only to this to-do.',
        },
      },
    },
  },
  {
    version: '1.17.0',
    slug: '1-17-0',
    path: '/patch-notes/1-17-0',
    updatedAt: '2026-12-26',
    title: {
      ko: '캘린더 일정, 아이두로 쉽게 옮겨 보세요',
      en: 'Move your calendar events to Aido, the easy way',
    },
    metaTitle: {
      ko: '아이두 1.17.0 업데이트: 캘린더 일정을 할 일로 가져오기',
      en: 'Aido 1.17.0: Import calendar events as to-dos',
    },
    description: {
      ko: '캘린더에 적어 둔 일정이 많아 아이두로 옮기기 어렵다는 이야기를 들었어요. 그래서 캘린더 일정을 할 일로 한 번에 옮기는 기능을 만들었어요. 기기의 iCloud·Google·Outlook 캘린더와 기간만 고르면 일정이 할 일로 들어와요. 기본으로 아이두 카테고리 한 곳에 모두 넣고, 원하면 캘린더마다 다른 곳에 넣을 수 있어요. 7일 안에는 되돌릴 수 있고, 무료는 30일, 프리미엄은 365일 뒤 일정까지 가져와요.',
      en: "We heard it's hard to switch when your plans already live in your calendar. So we made a way to turn calendar events into to-dos in one go. Pick iCloud, Google or Outlook calendars on your device and a date range, and your events arrive as to-dos. By default they all go into one Aido category, or you can put each calendar somewhere else. Undo within 7 days. Free covers the next 30 days, Premium up to 365.",
    },
    sections: [
      {
        id: 'choose-calendars',
        navLabel: { ko: '캘린더와 기간', en: 'Calendars and range' },
        icon: 'calendar',
        title: {
          ko: '가져올 캘린더와 기간을 골라요',
          en: 'Pick calendars and a range',
        },
        body: {
          ko: '마이 > 설정 > 캘린더 일정 가져오기를 열면 어떤 정보를 읽는지 먼저 알려 드려요. ‘계속’을 누른 뒤에만 캘린더 권한을 묻고, 이 기기에 이미 있는 iCloud·Google·Outlook 캘린더를 계정 이름별로 묶어 보여 줘요. 아이두에서 따로 로그인하지 않아요.',
          en: "Open Me > Settings > Import calendar events, and Aido first explains what it reads. Calendar permission is asked only after you tap Continue, and the iCloud, Google and Outlook calendars already on your device are listed under their account names. There's no separate sign-in inside Aido.",
        },
        points: {
          ko: [
            '공휴일·생일·구독 캘린더는 목록 맨 아래에 접혀 있고 처음에 선택하지 않아요. 필요하면 직접 체크해요.',
            '캘린더가 목록에 없다면 ‘캘린더가 목록에 없나요?’에서 이 기기에 계정을 추가하는 방법을 볼 수 있어요.',
            '기간은 오늘부터 시작일과 종료일을 직접 고르거나, 1주·1개월·3개월·6개월·1년으로 바로 골라요.',
            '무료 플랜은 오늘부터 30일 동안의 일정을 가져올 수 있고, 프리미엄은 365일까지 가져올 수 있어요. 가져오기 자체는 무료예요.',
            '필요할 때 한 번 복사해 오는 기능이라, 나중에 캘린더에서 바꾼 일정은 아이두에 따라오지 않아요. 캘린더는 읽기만 하고 바꾸거나 지우지 않아요.',
          ],
          en: [
            'Holiday, birthday and subscribed calendars are folded at the bottom and start unchecked. Check them yourself if you want them.',
            "If a calendar isn't listed, tap Missing a calendar? to see how to add its account to your device.",
            'Choose start and end dates from today, or tap 1 week, 1 month, 3 months, 6 months or 1 year.',
            'The free plan imports events for the next 30 days from today, and Premium up to 365. Importing itself is free.',
            "It's a one-time copy you start yourself, so later changes in your calendar don't carry over. Aido only reads your calendar and never changes or deletes events.",
          ],
        },
        screens: [
          {
            key: 'calendar-import-intro',
            alt: {
              ko: 'iCloud·Google·Outlook 캘린더에서 가져오고 일정의 제목·날짜·시간만 저장한다고 설명하고 ‘계속’ 버튼이 있는 아이두 캘린더 일정 가져오기 안내 화면',
              en: "Aido's Import calendar events explanation screen saying it works with iCloud, Google and Outlook calendars and saves only titles, dates and times, with a Continue button",
            },
            caption: {
              ko: '권한을 묻기 전에 먼저 알려 드려요.',
              en: 'You see what happens before any permission prompt.',
            },
          },
          {
            key: 'calendar-import-select',
            alt: {
              ko: '시작일·종료일과 1주·1개월 바로 고르기, 무료 30일 안내, 체크한 캘린더 목록이 보이는 아이두 캘린더 일정 가져오기 화면',
              en: "Aido's Import calendar events screen with start and end dates, 1 week and 1 month presets, the free 30-day note and checked calendars",
            },
            caption: {
              ko: '캘린더와 기간을 골라요.',
              en: 'Pick calendars and a range.',
            },
          },
        ],
      },
      {
        id: 'connect-categories',
        navLabel: { ko: '넣을 곳', en: 'Where they go' },
        icon: 'tags',
        title: {
          ko: '넣을 곳은 한 곳이면 돼요',
          en: 'One place is enough',
        },
        body: {
          ko: '가져온 일정은 기본으로 아이두 카테고리 한 곳에 모두 들어가요. 화면의 ‘가져올 일정 → 넣을 곳’에서 넣을 곳을 눌러 다른 아이두 카테고리로 바꾸거나 새로 만들 수 있어요. 캘린더마다 나누고 싶다면 ‘캘린더마다 다른 곳에 넣을래요’를 눌러요.',
          en: 'By default, every imported event goes into one Aido category. Under Events to import → Put them in, tap where they go to pick another Aido category or create a new one. To split them up, tap Put each calendar somewhere else.',
        },
        points: {
          ko: [
            '가져온 뒤에도 할 일은 언제든 다른 아이두 카테고리로 옮길 수 있어요.',
            '카테고리 한도는 그대로예요. 무료는 3개, 프리미엄은 30개까지 만들 수 있어요.',
            '카테고리마다 진행 중인 할 일은 300개까지예요.',
          ],
          en: [
            'You can move imported to-dos to another Aido category anytime.',
            'Category limits stay the same: 3 on Free and up to 30 on Premium.',
            'Each category holds up to 300 active to-dos.',
          ],
        },
        screens: [
          {
            key: 'calendar-import-categories',
            alt: {
              ko: '‘어디에 넣을까요?’ 단계에서 ‘가져올 일정’(이 기기 · 개인·학교/업무 12개) 아래 ‘넣을 곳’에 ‘중요한 일’ 카테고리와 ‘277개 더 넣을 수 있어요’, ‘캘린더마다 다른 곳에 넣을래요’ 링크가 보이는 아이두 화면',
              en: "Aido's Where should they go? step with Events to import (On this device, 12 events) above Put them in, showing the Important category, Room for 288 more and a Put each calendar somewhere else link",
            },
            caption: {
              ko: '기본은 아이두 카테고리 한 곳이에요.',
              en: 'By default, everything goes into one Aido category.',
            },
          },
        ],
      },
      {
        id: 'options',
        navLabel: { ko: '시간과 공개', en: 'Times and sharing' },
        icon: 'sliders',
        title: {
          ko: '시간과 공개 범위를 정해요',
          en: 'Choose times and sharing',
        },
        body: {
          ko: '‘시간도 가져오기’는 처음에 켜져 있어 일정의 시작 시간까지 가져와요. 끄면 날짜만 가져오고 리마인드 알림은 오지 않아요.',
          en: "Include times starts on, so each event's start time comes along. Turn it off to bring in dates only, with no reminders.",
        },
        points: {
          ko: [
            '가져온 할 일은 기본으로 비공개예요. ‘친구에게 공개’를 켜면 친구에게도 보여요.',
            '가져오기 전에 고른 일정의 제목·날짜·시간을 아이두 서버로 보낸다고 알려 드리고, ‘가져오기’를 눌러야 시작해요.',
          ],
          en: [
            'Imported to-dos are private by default. Turn on Share with friends to show them to friends.',
            'Before anything is sent, Aido tells you that the titles, dates and times of the events you picked go to its server. Nothing starts until you tap Import.',
          ],
        },
        screens: [
          {
            key: 'calendar-import-options',
            alt: {
              ko: '‘시간도 가져오기’와 ‘친구에게 공개’ 스위치, 보내는 정보 안내와 ‘가져오기’ 버튼이 보이는 아이두 가져오기 옵션 화면',
              en: 'Aido import options screen with Include times and Share with friends switches, a note on what is sent and an Import button',
            },
            caption: {
              ko: '시간과 공개 범위를 정하고 가져와요.',
              en: 'Set times and sharing, then import.',
            },
          },
        ],
      },
      {
        id: 'import-undo',
        navLabel: { ko: '가져오기와 되돌리기', en: 'Import and undo' },
        icon: 'undo',
        title: {
          ko: '가져오고, 7일 안에는 되돌려요',
          en: 'Import, and undo within 7 days',
        },
        body: {
          ko: '‘가져오기’를 누르면 고른 일정이 할 일로 들어와요. 가져오는 동안 앱을 나가도 이어서 가져오고, 끝나면 가져온 수와 건너뛴 이유를 보여 드려요. 가져온 지 7일 안에는 한 번에 되돌릴 수 있어요.',
          en: "Tap Import and the events you picked become to-dos. You can leave the app while it imports, and when it's done you see how many came in and why any were skipped. Within 7 days, you can undo the import all at once.",
        },
        points: {
          ko: [
            '같은 일정은 다시 가져와도 두 번 들어오지 않아요.',
            '되돌리면 아직 끝내지 않은 가져온 할 일만 지우고, 끝낸 할 일은 남겨 둬요.',
            '기기 캘린더에는 아무것도 쓰거나 지우지 않아요. 참석자·메모·장소는 보내지 않아요.',
            '가져오는 동안 받은 일정 정보는 할 일을 만드는 데만 써요. 자세한 내용은 개인정보처리방침에 있어요.',
          ],
          en: [
            "Importing the same events again won't add them twice.",
            "Undo removes only the imported to-dos you haven't finished. Completed ones stay.",
            'Nothing in your device calendar is changed or deleted. Attendees, notes and locations are never sent.',
            'Event details received during an import are used only to create your to-dos. See the Privacy Policy for details.',
          ],
        },
        screens: [
          {
            key: 'calendar-import-done',
            alt: {
              ko: '‘할 일 12개를 가져왔어요’와 7일 안 되돌리기 안내, ‘할 일 보러 가기’·‘되돌리기’ 버튼이 보이는 아이두 가져오기 결과 화면',
              en: 'Aido import result screen showing Imported 12 to-dos, a note on undoing within 7 days, and See to-dos and Undo buttons',
            },
            caption: {
              ko: '7일 안에는 한 번에 되돌릴 수 있어요.',
              en: 'Undo it all within 7 days.',
            },
          },
        ],
      },
      {
        id: 'more',
        navLabel: { ko: '그 밖에', en: 'Also new' },
        icon: 'wrench',
        title: { ko: '그 밖에 달라진 점', en: 'Also in this update' },
        body: {
          ko: '화면 읽기 기능을 쓰는 분과 Mac에서 쓰는 분을 위해 다듬고 고쳤어요.',
          en: 'A few improvements for screen reader users and a fix for Mac.',
        },
        points: {
          ko: [
            'VoiceOver·TalkBack으로도 캘린더와 기간을 고르고 가져오는 진행 상태를 들을 수 있어요.',
            'Mac에서 날씨를 열 때마다 위치 권한을 다시 묻던 문제를 고쳤어요.',
          ],
          en: [
            'VoiceOver and TalkBack can read the calendar and range choices and the import progress.',
            'Fixed Weather asking for location again every time you opened it on Mac.',
          ],
        },
        screens: [],
      },
    ],
    plans: {
      navLabel: { ko: '무료와 프리미엄', en: 'Free vs Premium' },
      title: {
        ko: '무료와 프리미엄, 이만큼 달라요',
        en: 'What Free and Premium include',
      },
      rows: [
        {
          label: {
            ko: '캘린더 일정 가져오기 기간',
            en: 'Calendar import range',
          },
          free: { ko: '오늘부터 30일', en: 'Next 30 days' },
          premium: { ko: '오늘부터 365일', en: 'Up to 365 days' },
        },
        {
          label: { ko: '카테고리', en: 'Categories' },
          free: { ko: '3개', en: '3' },
          premium: { ko: '30개', en: '30' },
        },
        {
          label: {
            ko: '카테고리마다 진행 중인 할 일',
            en: 'Active to-dos per category',
          },
          free: { ko: '300개', en: '300' },
          premium: { ko: '300개', en: '300' },
        },
      ],
      note: {
        ko: '캘린더 일정 가져오기와 7일 안 되돌리기는 플랜과 상관없이 쓸 수 있어요. 구독 가격과 자세한 조건은 앱에서 확인할 수 있어요.',
        en: 'Importing calendar events and undoing within 7 days work on every plan. See prices and full terms in the app.',
      },
      screen: {
        key: 'calendar-import-premium',
        alt: {
          ko: '‘더 먼 일정은 프리미엄으로 가져올 수 있어요’와 무료 30일·프리미엄 365일 비교, ‘프리미엄 보기’ 버튼이 보이는 아이두 안내 시트',
          en: 'Aido sheet saying Import events further ahead with Premium, comparing Free 30 days with Premium 365 days, with a See Premium button',
        },
        caption: {
          ko: '프리미엄은 365일 뒤 일정까지 가져와요.',
          en: 'Premium imports up to 365 days ahead.',
        },
      },
    },
  },
  {
    version: '1.16.0',
    slug: '1-16-0',
    path: '/patch-notes/1-16-0',
    updatedAt: '2026-12-26',
    title: {
      ko: '이유를 보여 주는 AI 제안, 차트로 보는 AI 리포트',
      en: 'AI suggestions that show why, AI reports in charts',
    },
    metaTitle: {
      ko: '아이두 1.16.0 업데이트: 새로워진 AI 제안·AI 리포트',
      en: 'Aido 1.16.0: New AI suggestions and AI reports',
    },
    description: {
      ko: '자주 하는 할 일을 최근 2주 기록과 함께 반복 할 일로 제안하고, AI 리포트는 날마다 끝낸 할 일과 주로 끝낸 시간을 차트로 보여 줘요. 무료로도 이번 주 내 기록을 보고, AI 제안과 AI 리포트를 예시로 미리 볼 수 있어요.',
      en: "AI suggests to-dos you do often as repeating to-dos, with your last 2 weeks as the reason, and AI reports chart what you finish each day and when. On the free plan, see this week's record and preview both with sample data.",
    },
    sections: [
      {
        id: 'ai-suggestions',
        navLabel: { ko: 'AI 제안', en: 'AI suggestions' },
        icon: 'repeat',
        title: {
          ko: 'AI 제안: 자주 하는 할 일을 반복으로 만들어요',
          en: 'AI suggestions: make what you do often repeat',
        },
        body: {
          ko: 'AI가 최근 2주 기록에서 자주 하는 할 일을 찾아, 만들어질 반복 할 일과 같은 모양으로 보여 줘요. ‘최근 2주 14번 중 13번 끝냈어요’처럼 이유를 보고 ‘반복으로 만들기’를 누르면 매번 적지 않아도 돼요. 프리미엄 기능이에요.',
          en: 'AI looks at your last 2 weeks, finds to-dos you do often and shows each one just like the repeating to-do it becomes. See why, like “Done 13 of 14 times in the last 2 weeks,” then tap Make it repeat so you never retype it. This is a Premium feature.',
        },
        points: {
          ko: [
            '‘오후 12:40 · 매주 월·화·목’처럼 시각과 반복이 할 일 목록과 똑같이 보여요.',
            '아침 분석을 기다리지 않아도 돼요. 오늘 아직 분석 전이라면 ‘지금 분석 받기’로 바로 받아요.',
            '제안이 없을 때도 살펴보는 중인지, 오늘 제안을 모두 정리했는지, 할 일이 더 필요한지와 다음에 살펴볼 시각을 알려 드려요.',
            '띄어쓰기·이모지만 다른 제목은 하나로 묶고, 이미 반복 중인 할 일은 다시 제안하지 않아요.',
          ],
          en: [
            'The time and repeat look just like your to-do list, like “12:40 PM · Weekly on Mon, Tue, Thu.”',
            "No need to wait for the morning. If today's check hasn't run yet, tap Check now.",
            "When there's nothing to suggest, you'll see whether we're still looking, you're all caught up, or we need more to-dos, plus when we'll look again.",
            "Titles that differ only in spacing or emoji count as one, and to-dos that already repeat aren't suggested again.",
          ],
        },
        screens: [
          {
            key: 'suggestion-rows',
            alt: {
              ko: '‘영양제 먹기 · 오전 8:30 · 매일 · 최근 2주 14번 중 13번 끝냈어요’처럼 시각·반복·이유와 ‘필요 없어요’·‘반복으로 만들기’ 버튼이 보이는 아이두 AI 제안 예시 화면',
              en: 'Aido AI suggestions sample screen with “Take vitamins, 8:30 AM, Daily, Done 13 of 14 times in the last 2 weeks” and Not needed and Make it repeat buttons',
            },
            caption: {
              ko: '제안마다 이유와 버튼 두 개가 붙어요(예시 화면).',
              en: 'Each suggestion comes with a reason and two buttons (sample screen).',
            },
          },
        ],
      },
      {
        id: 'ai-reports',
        navLabel: { ko: 'AI 리포트', en: 'AI reports' },
        icon: 'chart',
        title: {
          ko: 'AI 리포트: 나아진 만큼 차트로 보여요',
          en: 'AI reports: see your progress in charts',
        },
        body: {
          ko: '맨 위에서 달성률과 지난번보다 얼마나 바뀌었는지 먼저 보고, 날마다 끝낸 할 일 막대와 주로 끝낸 시간을 보여 주는 24시간 차트, 카테고리별 분석으로 이어져요. 끝에서는 AI 코치가 이번 기간을 짧게 돌아보고 다음에 해 볼 팁을 알려 줘요. 프리미엄 기능이에요.',
          en: 'Start with your completion rate and how much it changed, then see what you finished each day, a 24-hour chart of when you usually finish and a breakdown by category. At the end, your AI coach sums up the period and suggests what to try next. This is a Premium feature.',
        },
        points: {
          ko: [
            '막대를 누르면 그날 몇 개 중 몇 개를 끝냈는지 보여요.',
            '리포트 목록 맨 위 카드에서 최근 8주 달성률 흐름을 선으로 보고, 누르거나 옆으로 밀어 주마다 확인해요.',
            '주간 리포트는 월요일, 월간 리포트는 1일 오전 11시 30분에 도착해요.',
            'AI가 글을 쓰지 못한 때에는 ‘AI 코치’ 대신 ‘이번 기간 요약’으로 보여 드려요.',
          ],
          en: [
            'Tap a bar to see how many you finished that day.',
            'The card at the top of your reports shows your completion over the last 8 weeks. Tap or slide across it to see each week.',
            'Weekly reports arrive on Mondays and monthly reports on the 1st, at 11:30 AM.',
            "If AI couldn't write a note, you'll see “Summary for this period” instead of “AI coach.”",
          ],
        },
        screens: [
          {
            key: 'report-summary',
            alt: {
              ko: '예시 데이터로 달성률 78%와 ‘6%p 올랐어요’, 완료 25/32, 날마다 끝낸 할 일 막대가 보이는 아이두 AI 리포트 예시 화면',
              en: 'Aido AI report sample screen with 78% completion, “Up 6 pts,” 25 of 32 done and bars for what you finished each day',
            },
            caption: {
              ko: '달성률 변화와 날마다 끝낸 할 일',
              en: 'Your completion change and each day',
            },
          },
          {
            key: 'report-charts',
            alt: {
              ko: '오전 7시에 가장 많이 끝낸 24시간 차트와 업무·공부·운동 카테고리별 분석이 보이는 아이두 AI 리포트 예시 화면',
              en: 'Aido AI report sample screen with a 24-hour chart peaking at 7 AM and a breakdown for Work, Study and Workout',
            },
            caption: {
              ko: '주로 끝낸 시간과 카테고리별 분석',
              en: 'When you finish, and by category',
            },
          },
        ],
      },
      {
        id: 'free',
        navLabel: { ko: '무료로도', en: 'On the free plan' },
        icon: 'gift',
        title: {
          ko: '무료로도 이번 주 내 기록을 봐요',
          en: "See this week's record for free",
        },
        body: {
          ko: 'AI 리포트 화면에서 이번 주 요일마다 끝낸 할 일을 막대로 보여 드려요. 아직 오지 않은 날은 따로 표시하고, 막대를 누르면 그날 기록이 보여요. AI 분석과 코치 한마디는 프리미엄에서 받을 수 있어요.',
          en: 'The AI reports screen shows what you finished each day this week as bars. Days still ahead are marked, and you can tap a bar to see that day. AI analysis and coach notes come with Premium.',
        },
        points: {
          ko: [
            'AI 제안은 예시 4가지로, AI 리포트는 주간·월간 예시 리포트로 미리 볼 수 있어요.',
            '예시 리포트는 실제 리포트와 같은 화면이라 AI 코치 글까지 모두 열어 볼 수 있어요.',
          ],
          en: [
            'Preview AI suggestions with 4 examples, and AI reports with sample weekly and monthly reports.',
            'Sample reports use the same screens as real ones, so you can open everything, coach notes included.',
          ],
        },
        screens: [],
      },
      {
        id: 'notifications',
        navLabel: { ko: '알림', en: 'Alerts' },
        icon: 'bell',
        title: {
          ko: 'AI 제안 알림은 오전 9시에',
          en: 'AI suggestion alerts at 9 AM',
        },
        body: {
          ko: '새 제안을 찾으면 오전 9시에 ‘자주 하는 할 일을 찾았어요 ✨’ 알림으로 알려 드려요. ‘지금 분석 받기’로 받은 제안은 이미 보고 있으니 알림을 보내지 않아요.',
          en: "When we find new suggestions, you'll get “We found to-dos you do often ✨” at 9 AM. Suggestions you get with Check now don't send an alert, since you're already looking at them.",
        },
        points: {
          ko: [
            '마이 > 알림 설정 > 푸시 알림의 ‘AI 제안·리포트 알림’을 끄면 AI 제안과 주간·월간 리포트 푸시만 오지 않아요. 앱의 알림 목록에는 그대로 남아요.',
            'AI 제안 알림은 광고성 알림이 아닌 서비스 알림이라 ‘(광고)’ 표시 없이 와요.',
            '무료 사용자도 이 설정을 미리 꺼 둘 수 있어요.',
          ],
          en: [
            'Turn off “AI suggestions & reports” in Me > Notification settings > Push notifications to stop push alerts for AI suggestions and weekly and monthly reports only. They still show in Notifications in the app.',
            'AI suggestion alerts are service notifications, not promotions.',
            'Free users can turn it off ahead of time, too.',
          ],
        },
        screens: [],
      },
      {
        id: 'fixes',
        navLabel: { ko: '고친 점', en: 'Fixes' },
        icon: 'wrench',
        title: { ko: '고친 점', en: 'Fixes' },
        body: {
          ko: '리포트와 제안에서 헷갈리던 부분을 고쳤어요.',
          en: 'We fixed a few confusing things in reports and suggestions.',
        },
        points: {
          ko: [
            '리포트 화면이 다음 리포트를 오전 8시에 온다고 안내하던 문제를 고쳤어요. 실제 도착 시각인 오전 11시 30분으로 보여요.',
            '영어로 쓸 때 지운 카테고리가 리포트에 ‘기타’로 보이던 문제를 고쳤어요. 이제 ‘Other’로 보여요.',
            '할 일이 아주 많으면 AI 제안을 받지 못하던 문제를 고쳤어요.',
          ],
          en: [
            'The reports screen said your next report would come at 8 AM. It now shows the actual time, 11:30 AM.',
            'Deleted categories in English reports showed as “기타.” They now show as “Other.”',
            'AI suggestions now arrive even when you have a lot of to-dos.',
          ],
        },
        screens: [],
      },
    ],
    plans: {
      navLabel: { ko: '무료와 프리미엄', en: 'Free vs Premium' },
      title: {
        ko: '무료와 프리미엄, 이만큼 달라요',
        en: 'What Free and Premium include',
      },
      rows: [
        {
          label: { ko: 'AI 제안', en: 'AI suggestions' },
          free: { ko: '예시로 미리 보기', en: 'Preview with examples' },
          premium: {
            ko: '매일 오전 9시, 최근 2주 기록으로',
            en: 'Every day at 9 AM, from your last 2 weeks',
          },
        },
        {
          label: {
            ko: 'AI 주간·월간 리포트',
            en: 'AI weekly and monthly reports',
          },
          free: { ko: '예시로 미리 보기', en: 'Preview with samples' },
          premium: {
            ko: '매주·매월 내 기록으로',
            en: 'Every week and month, from your to-dos',
          },
        },
        {
          label: { ko: '날마다 끝낸 할 일 막대', en: 'Daily completion bars' },
          free: { ko: '이번 주 내 기록', en: "This week's record" },
          premium: {
            ko: '리포트마다 기간 전체',
            en: 'The whole period in every report',
          },
        },
      ],
      note: {
        ko: '할 일 추가와 완료, 직접 만드는 반복 할 일은 플랜과 상관없이 쓸 수 있어요. 구독 가격과 자세한 조건은 앱에서 확인할 수 있어요.',
        en: 'Adding and completing to-dos, and repeating to-dos you set up yourself, work on every plan. See prices and full terms in the app.',
      },
      screen: {
        key: 'report-coach',
        alt: {
          ko: '예시 데이터의 AI 코치 글과 팁 두 가지, ‘구독하고 리포트 받기’ 버튼이 보이는 아이두 AI 리포트 예시 화면',
          en: 'Aido AI report sample screen with a coach note, two tips and a Subscribe to get reports button',
        },
        caption: {
          ko: '예시 리포트는 AI 코치 글까지 볼 수 있어요.',
          en: 'Sample reports include the coach note.',
        },
      },
    },
  },
  {
    version: '1.15.0',
    slug: '1-15-0',
    path: '/patch-notes/1-15-0',
    updatedAt: '2026-12-26',
    title: {
      ko: '말로 할 일 만들기와 회의 녹음 요약',
      en: 'Speak to add and AI meeting summaries',
    },
    metaTitle: {
      ko: '아이두 1.15.0 업데이트: 말로 할 일 만들기·AI 회의 녹음 요약',
      en: 'Aido 1.15.0: Speak to add to-dos and AI meeting summaries',
    },
    description: {
      ko: '길게 말하면 AI가 할 일 여러 개로 나누고 날짜·시간·반복까지 채워요. 회의·수업 녹음을 요약해 주는 말로 메모하기, 반복 할 일, 새 프리미엄 화면과 연간 구독 2주 무료 체험까지 실제 화면으로 소개해요.',
      en: 'Talk as long as you like and AI splits it into to-dos with dates, times and repeats filled in. See the new Voice notes for meetings and classes, repeating to-dos, the new Premium screen and a 2-week free trial on yearly plans in real app screens.',
    },
    sections: [
      {
        id: 'speak-to-add',
        navLabel: { ko: '말로 할 일 만들기', en: 'Speak to add' },
        icon: 'mic',
        title: {
          ko: '말로 할 일 만들기: 길게 말하면 AI가 나눠요',
          en: 'Speak to add: talk, and AI splits it into to-dos',
        },
        body: {
          ko: '할 일 추가 화면에서 마이크를 누르고 하고 싶은 일을 이어서 말해 보세요. 음성 인식이 말을 글자로 바꾸면, AI가 그 글을 할 일 여러 개로 나누고 날짜·시간·반복·카테고리·나만 보기까지 채워요.',
          en: 'Tap the mic on the add screen and say everything on your mind. Speech recognition turns your words into text, then AI splits that text into several to-dos and fills in dates, times, repeats, categories and private settings.',
        },
        points: {
          ko: [
            '“오늘 3시에 치과에 전화하고 퇴근길에 우유 사기”처럼 한 번에 말해도 돼요.',
            '“매일”, “월수금”, “다음 주 내내”, “나만 보게”도 알아들어요.',
            '말하는 동안 들은 내용이 바로 글자로 보여요.',
          ],
          en: [
            'Say it all at once, like “call the dentist at 3 and buy milk on the way home.”',
            'It understands “every day,” “Mon, Wed and Fri,” “all next week” and “just for me.”',
            'What it hears appears as text while you talk.',
          ],
        },
        screens: [
          {
            key: 'speak-listening',
            alt: {
              ko: '‘내일 아침 7시에 헬스장 가고’처럼 말한 내용이 글자로 바로 보이는 아이두 말로 할\u00a0일 만들기 듣기\u00a0화면',
              en: 'Aido Speak to add listening screen showing spoken words as text while you\u00a0talk',
            },
            caption: {
              ko: '말하는 동안 들은 말이 글자로 보여요.',
              en: 'Your words appear as you\u00a0talk.',
            },
          },
          {
            key: 'speak-ai-info',
            alt: {
              ko: '‘길게 말하면 AI가 할\u00a0일로 나눠요’ 설명과 이번 달 남은 횟수가 보이는 아이두 할\u00a0일 추가\u00a0시트',
              en: 'Aido add sheet explaining that AI splits what you say into to-dos, with the uses left this\u00a0month',
            },
            caption: {
              ko: 'ⓘ를 누르면 남은 횟수와 초기화 날을 봐요.',
              en: 'Tap ⓘ to see uses left and when they\u00a0reset.',
            },
          },
        ],
      },
      {
        id: 'review-before-adding',
        navLabel: { ko: '고르고 고치기', en: 'Pick and edit' },
        icon: 'list-checks',
        title: {
          ko: '추가하기 전에 고르고 고쳐요',
          en: 'Pick and edit before you add',
        },
        body: {
          ko: 'AI가 나눈 할 일은 목록으로 먼저 보여요. 추가할 것만 체크하고, 할 일을 누르면 제목·날짜·시간·반복을 고칠 수 있어요. 아래 버튼을 누르기 전에는 아무것도 저장되지 않아요.',
          en: 'The to-dos AI suggests show up as a list first. Check only the ones you want, and tap one to edit its title, date, time or repeat. Nothing is saved until you tap the button at the bottom.',
        },
        points: {
          ko: [
            '이미 있는 할 일은 ‘이미 있어요’로 알려 주고 처음엔 체크하지 않아요.',
            '잘 안 되면 횟수는 차감되지 않고, 직접 입력은 계속 무료예요.',
          ],
          en: [
            'To-dos you already have are marked and left unchecked at first.',
            "Failed attempts don't count, and typing to-dos yourself stays free.",
          ],
        },
        screens: [],
        comparison: {
          before: {
            key: 'voice-add',
            label: { ko: '1.14.2까지', en: 'Up to 1.14.2' },
            alt: {
              ko: '1.14.2까지의 아이두 할 일 추가 화면. 말로 할 일을 하나씩 넣었어요',
              en: 'Aido add screen up to 1.14.2, where you added one to-do at a time by voice',
            },
          },
          after: {
            key: 'speak-review',
            label: { ko: '1.15.0부터', en: 'From 1.15.0' },
            alt: {
              ko: 'AI가 말한 내용을 할 일 여러 개로 나누고 추가할 것을 고르는 아이두 1.15.0 화면',
              en: 'Aido 1.15.0 screen where AI splits what you said into several to-dos to pick from',
            },
          },
        },
      },
      {
        id: 'voice-notes',
        navLabel: { ko: '말로 메모하기', en: 'Voice notes' },
        icon: 'audio-lines',
        title: {
          ko: '말로 메모하기: 회의·수업 녹음을 AI가 요약해요',
          en: 'Voice notes: AI sums up your meetings and classes',
        },
        body: {
          ko: '메모 탭에서 말로 메모하기를 누르고 회의나 수업을 들려주세요. 녹음을 멈추고 정리하면 AI가 요약과 핵심 포인트, 해야 할 일을 찾아 줘요. 찾은 할 일은 고른 뒤 바로 추가할 수 있어요.',
          en: 'Tap Voice notes on the Notes tab and let it hear a meeting or class. Stop and sort it out, and AI finds a summary, key points and to-dos. Pick the to-dos you want and add them right away.',
        },
        points: {
          ko: [
            '녹음하는 동안 중요한 순간에 표시를 남길 수 있어요.',
            '핵심 포인트를 누르면 그 지점부터 다시 들을 수 있어요.',
            '녹음 파일은 기기에 저장되고 아이두 서버로 보내지 않아요. 30일이 지나면 자동으로 지워지고, 마이 탭 > 녹음 저장 공간에서 언제든 지울 수 있어요.',
          ],
          en: [
            'Mark the moments that matter while you record.',
            'Tap a key point to listen from there.',
            "Audio files are saved on your device and aren't sent to Aido's servers. They're deleted automatically after 30 days, and you can delete them anytime in Me > Recording storage.",
          ],
        },
        screens: [
          {
            key: 'voice-note-record',
            alt: {
              ko: '회의를 녹음하며 중요한 순간을 표시하는 아이두 말로 메모하기 녹음 화면',
              en: 'Aido Voice notes recording screen with marks for important moments',
            },
            caption: {
              ko: '녹음하며 중요한 순간을 표시해요.',
              en: 'Mark important moments as you record.',
            },
          },
          {
            key: 'voice-note-result',
            alt: {
              ko: 'AI가 정리한 회의 요약과 시간이 붙은 핵심 포인트가 보이는 아이두 말로 메모하기 결과 화면',
              en: 'Aido Voice notes result with an AI meeting summary and time-stamped key points',
            },
            caption: {
              ko: '요약과 핵심 포인트, 할 일을 찾아 줘요.',
              en: 'Get a summary, key points and to-dos.',
            },
          },
        ],
      },
      {
        id: 'notes-to-todos',
        navLabel: { ko: '메모를 할 일로', en: 'Notes to to-dos' },
        icon: 'notebook-pen',
        title: {
          ko: '적어 둔 메모도 AI가 할 일로 정리해요',
          en: 'AI turns your written notes into to-dos',
        },
        body: {
          ko: '메모에서 ‘AI로 할 일 나누기’를 누르면 AI가 적어 둔 글을 할 일로 나눠요. 말로 할 일 만들기와 같은 방식으로 추가할 것만 고르고 고칠 수 있어요.',
          en: 'Tap “Split into to-dos with AI” on a note, and AI splits what you wrote into to-dos. Just like Speak to add, pick and edit the ones you want.',
        },
        points: { ko: [], en: [] },
        screens: [],
        comparison: {
          before: {
            key: 'memo-ai',
            label: { ko: '1.14.2까지', en: 'Up to 1.14.2' },
            alt: {
              ko: '1.14.2까지의 아이두 메모 AI 결과 화면',
              en: 'Aido note AI results screen up to 1.14.2',
            },
          },
          after: {
            key: 'memo-ai-review',
            label: { ko: '1.15.0부터', en: 'From 1.15.0' },
            alt: {
              ko: '이사 준비 메모를 AI가 할 일 4개로 나누고 추가할 것을 고르는 아이두 1.15.0 화면',
              en: 'Aido 1.15.0 screen where AI splits a moving checklist note into 4 to-dos to pick from',
            },
          },
        },
      },
      {
        id: 'repeating-todos',
        navLabel: { ko: '반복 할 일', en: 'Repeating to-dos' },
        icon: 'repeat',
        title: {
          ko: '반복 할 일: 매일부터 매주 월수금까지',
          en: 'Repeating to-dos: from daily to every Mon, Wed and Fri',
        },
        body: {
          ko: '반복을 매일·주중·주말·매주·격주·매월로 고르고, 기간을 정하거나 계속 반복할 수 있어요. “매주 월수금 운동”처럼 말해도 반복 할 일로 만들어요.',
          en: 'Repeat a to-do daily, on weekdays, weekly, every other week or monthly, for a set period or with no end. Saying “work out every Mon, Wed and Fri” works, too.',
        },
        points: {
          ko: [
            '고치거나 지울 때는 이 할 일만, 이 할 일과 이후 할 일, 이 반복 전체 중에서 골라요.',
            '목록에서 반복 주기를 바로 볼 수 있어요.',
          ],
          en: [
            'When you edit or delete one, choose Just this one, This and following, or All in this repeat.',
            'The list shows how often each to-do repeats.',
          ],
        },
        screens: [
          {
            key: 'repeat-weekdays',
            alt: {
              ko: '주중 반복과 요일을 고르는 아이두 반복 설정 시트',
              en: 'Aido repeat sheet with weekdays selected',
            },
            caption: {
              ko: '요일과 기간을 골라요.',
              en: 'Choose the days and how long.',
            },
          },
        ],
      },
      {
        id: 'premium',
        navLabel: { ko: '프리미엄·무료 체험', en: 'Premium and free trial' },
        icon: 'crown',
        title: {
          ko: '새 프리미엄 화면과 연간 구독 2주 무료 체험',
          en: 'A new Premium screen and 2 weeks free on yearly plans',
        },
        body: {
          ko: '혜택을 한 장씩 넘겨 보고, 무료와 프리미엄을 표로 비교해요. 항목 이름을 누르면 설명이 나와요. 결제가 끝나면 방금 고른 요금제로 바로 써 볼 수 있는 시작 화면을 보여 줘요.',
          en: 'Swipe through the benefits and compare Free and Premium in a table. Tap a feature name to see what it does. After you subscribe, a welcome screen helps you get started with your plan.',
        },
        points: {
          ko: [
            '연간 구독을 처음 시작하면 2주 무료 체험을 받을 수 있어요(스토어가 대상으로 정한 계정).',
            '무료 체험은 끝나기 3일 전에, 연간 구독은 갱신 7일 전에 알려 드려요.',
            'AI를 쓰는 곳에는 이번 달 남은 횟수가 보이고, 다 쓰면 몇 회 썼는지와 언제 초기화되는지 알려 드려요.',
          ],
          en: [
            'New yearly subscribers can get 2 weeks free (accounts the store marks as eligible).',
            "We'll remind you 3 days before a free trial ends and 7 days before a yearly plan renews.",
            'Places that use AI show how many uses are left this month. Run out? See your usage and when it resets.',
          ],
        },
        screens: [
          {
            key: 'paywall-benefits',
            alt: {
              ko: '‘AI 할 일 만들기 넉넉하게’ 혜택 카드가 보이는 아이두 프리미엄 화면',
              en: 'Aido Premium screen with a benefit card for AI to-dos',
            },
            caption: {
              ko: '혜택을 넘겨 보며 확인해요.',
              en: 'Swipe through the benefits.',
            },
          },
          {
            key: 'paywall-compare',
            alt: {
              ko: 'AI 기능과 한도를 무료와 프리미엄으로 비교한 아이두 표',
              en: 'Aido table comparing AI features and limits on Free and Premium',
            },
            caption: {
              ko: '무료와 프리미엄을 표로 비교해요.',
              en: 'Compare Free and Premium at a glance.',
            },
          },
        ],
      },
      {
        id: 'large-screens',
        navLabel: { ko: '큰 화면', en: 'Wide screens' },
        icon: 'tablet',
        title: {
          ko: 'iPad·접는 폰·iPhone Duo에서는 두 칸으로',
          en: 'Two panes on iPad, foldables and iPhone Duo',
        },
        body: {
          ko: '넓은 화면에서는 마이 탭이 두 칸으로 보여요. 왼쪽 메뉴는 그대로 두고 오른쪽 화면만 바뀌어서, 설정과 친구, 리포트를 오가기 편해요.',
          en: 'On wide screens, the Me tab shows two panes. The menu stays on the left while the right side changes, so moving between settings, friends and reports is easier.',
        },
        points: { ko: [], en: [] },
        screens: [
          {
            key: 'mypage-two-pane',
            alt: {
              ko: '펼친 iPhone Duo에서 왼쪽에 메뉴, 오른쪽에 내용이 보이는 아이두 마이 탭',
              en: 'Aido Me tab on an unfolded iPhone Duo with the menu on the left and content on the right',
            },
            caption: {
              ko: '펼친 iPhone Duo의 마이 탭',
              en: 'The Me tab on an unfolded iPhone Duo',
            },
          },
        ],
      },
      {
        id: 'more',
        navLabel: { ko: '그 밖에', en: 'More' },
        icon: 'sparkles',
        title: { ko: '그 밖에 달라진 점', en: 'More changes' },
        body: {
          ko: '매일 쓰는 작은 부분도 다듬었어요.',
          en: 'We also polished the little things you use every day.',
        },
        points: {
          ko: [
            '알림은 가입 직후 한 번만 묻고, 위치는 날씨를 볼 때만 물어요. 알림을 꺼 둔 채 할 일 시간을 정하면 그 자리에서 알려 드려요.',
            '해외에 가도 할 일 시간이 그대로예요. 한국에서 오전 10시로 정한 할 일은 다른 나라에서도 오전 10시에 알려 드려요.',
            '읽지 않은 알림이 있으면 채운 종과 주황 점으로 알려 줘요.',
            '숨길 답글이 없는데도 ‘답글 숨기기’가 보이던 문제와, 앱이 꺼져 있을 때 알림을 누르면 할 일 탭이 열리던 문제를 고쳤어요.',
          ],
          en: [
            "We ask for notifications once at sign-up and for location only when you check the weather. If notifications are off when you set a time for a to-do, we'll tell you right there.",
            'To-do times stay put when you travel. A to-do set for 10 AM in Korea still reminds you at 10 AM local time abroad.',
            'A filled bell with an orange dot shows when you have unread notifications.',
            'Fixed “Hide replies” showing with nothing to hide, and tapping a notification while the app was closed opening the to-do tab.',
          ],
        },
        screens: [
          {
            key: 'notification-intro',
            alt: {
              ko: '‘할 일 시간에 맞춰 알려드릴게요’ 안내와 알림 받기 버튼이 있는 아이두 가입 직후 화면',
              en: 'Aido screen right after sign-up explaining notifications with a button to turn them on',
            },
            caption: {
              ko: '알림은 가입 직후 한 번만 물어요.',
              en: 'We ask about notifications once at sign-up.',
            },
          },
        ],
      },
    ],
    plans: {
      navLabel: { ko: '무료와 프리미엄', en: 'Free vs Premium' },
      title: {
        ko: '무료와 프리미엄, 이만큼 써요',
        en: 'What Free and Premium include',
      },
      rows: [
        {
          label: {
            ko: 'AI 할 일 만들기(글·말·메모 공통)',
            en: 'AI to-dos (text, voice and notes)',
          },
          free: { ko: '월 10회', en: '10 a month' },
          premium: {
            ko: '월 1,000회까지 넉넉하게',
            en: 'Up to 1,000 a month',
          },
        },
        {
          label: { ko: '말로 메모하기', en: 'Voice notes' },
          free: {
            ko: '월 3회, 회당 3분까지',
            en: '3 a month, up to 3 min each',
          },
          premium: {
            ko: '월 100회, 회당 30분까지',
            en: '100 a month, up to 30 min each',
          },
        },
        {
          label: {
            ko: '녹음 다시 듣기·핵심 포인트 이동',
            en: 'Replay and jump to key points',
          },
          free: { ko: '쓸 수 있어요', en: 'Included' },
          premium: { ko: '쓸 수 있어요', en: 'Included' },
        },
        {
          label: { ko: '친구', en: 'Friends' },
          free: {
            ko: '5명(조건을 채운 초대마다 +1)',
            en: '5 (+1 for each qualifying invite)',
          },
          premium: { ko: '무제한', en: 'Unlimited' },
        },
        {
          label: { ko: '카테고리', en: 'Categories' },
          free: { ko: '3개', en: '3' },
          premium: { ko: '30개', en: '30' },
        },
        {
          label: { ko: '콕 찌르기·응원', en: 'Nudges and cheers' },
          free: { ko: '하루 3회씩', en: '3 each a day' },
          premium: { ko: '무제한', en: 'Unlimited' },
        },
      ],
      note: {
        ko: '할 일 추가와 완료는 플랜과 상관없이 쓸 수 있어요. 구독 가격과 자세한 조건은 앱에서 확인할 수 있어요.',
        en: 'Adding and completing to-dos works on every plan. See prices and full terms in the app.',
      },
      screen: {
        key: 'usage-card',
        alt: {
          ko: '이번 달 AI 할 일 만들기와 말로 메모 정리 사용량이 보이는 아이두 마이 탭',
          en: "Aido Me tab showing this month's AI to-do and voice note usage",
        },
        caption: {
          ko: '이번 달 사용량은 마이 탭에서 봐요.',
          en: "Check this month's usage in the Me tab.",
        },
      },
    },
  },
] as const satisfies readonly ReleaseHighlightContent[];

export type ReleaseHighlight = (typeof releaseHighlights)[number];

export function getReleaseHighlight(slug: string) {
  return releaseHighlights.find((highlight) => highlight.slug === slug);
}

export function getReleaseHighlightByVersion(version: string) {
  return releaseHighlights.find((highlight) => highlight.version === version);
}
