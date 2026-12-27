import type { FeatureGuideSlug } from '@/features/feature-guides/data/feature-guides';

import type { Localized } from '../config';

type CompareRow = {
  feature: string;
  aido: string;
  todomate: string;
  ticktick: string;
  todoist: string;
};

/** 경쟁 앱 정보는 공식 페이지·스토어에서 확인한 사실만 쓴다. */
type CompareContent = {
  title: string;
  metaTitle: string;
  description: string;
  checkedLabel: string;
  intro: string[];
  tableTitle: string;
  tableCaption: string;
  featureLabel: string;
  apps: { aido: string; todomate: string; ticktick: string; todoist: string };
  /** 성격이 비슷한 행끼리 묶는다. */
  rowGroups: CompareRow[][];
  tableNote: string;
  whyTitle: string;
  highlight: { title: string; body: string; links: { label: string; slug: FeatureGuideSlug }[] };
  points: { title: string; body: string; slug: FeatureGuideSlug }[];
  sourcesTitle: string;
  sources: { label: string; url: string }[];
  disclaimer: string;
  faq: { question: string; answer: string }[];
};

export type CompareMessages = {
  compare: CompareContent;
};

export const compareMessages: Localized<CompareMessages> = {
  ko: {
    compare: {
      title: '할\u00a0일 앱 비교: 투두메이트, TickTick, Todoist와\u00a0아이두',
      metaTitle: '할\u00a0일 앱 비교: 투두메이트·TickTick·Todoist와 아이두',
      description:
        '투두메이트 대안을 찾고 있나요? 아이두와 투두메이트, TickTick, Todoist에서 할\u00a0일을 공유하는 방식이 어떻게 다른지 살펴보세요. AI 입력과 캘린더, 요금제도 비교했어요.',
      checkedLabel: '공식 정보 확인일',
      intro: [
        '아이두는 각자 할\u00a0일을 관리하면서 원하는 일만 친구에게 공개하는 앱이에요. 함께 운동하는 습관을 들이려면 친구 피드와 응원 기능을 살펴보세요. 팀원과 업무를 나눌 때는 목록이나 프로젝트를 공유하는 방식이 중요해요.',
        '아래 표는 각 앱의 공식 웹사이트와 App Store 소개에 적힌 내용으로 정리했어요. 공식 페이지에서 찾지 못한 기능은 ‘확인 안 됨’으로\u00a0표시했어요.',
      ],
      tableTitle: '기능 한눈에 비교',
      tableCaption: '아이두·투두메이트·TickTick·Todoist 기능\u00a0비교',
      featureLabel: '기능',
      apps: {
        aido: '아이두',
        todomate: '투두메이트',
        ticktick: 'TickTick',
        todoist: 'Todoist',
      },
      rowGroups: [
        [
          {
            feature: '친구 할\u00a0일 보기',
            aido: '내가 공개한 할\u00a0일만 친구 피드에 표시',
            todomate: '팔로우·피드',
            ticktick: '목록 공유',
            todoist: '프로젝트 공유',
          },
          {
            feature: '응원·반응',
            aido: '콕 찌르기·댓글·하트',
            todomate: '이모지 반응',
            ticktick: '확인 안 됨',
            todoist: '확인 안 됨',
          },
        ],
        [
          {
            feature: '말로 할\u00a0일 만들기(AI)',
            aido: '말 한 번에 할\u00a0일 여러 개(무료 월 10번)',
            todomate: '확인 안 됨',
            ticktick: 'AI 음성 캡처(Premium)',
            todoist: 'Ramble(무료는 횟수 제한)',
          },
          {
            feature: 'AI 추천·리포트',
            aido: '주간·월간 리포트, 반복 제안(프리미엄)',
            todomate: '기록 기반 할\u00a0일 추천',
            ticktick: 'AI 어시스턴트(Premium)',
            todoist: 'Todoist Assist',
          },
        ],
        [
          {
            feature: '날씨 브리핑',
            aido: '지원',
            todomate: '확인 안 됨',
            ticktick: '확인 안 됨',
            todoist: '확인 안 됨',
          },
          {
            feature: '홈 화면 위젯',
            aido: '오늘 할\u00a0일·달력·올해',
            todomate: '지원',
            ticktick: '지원',
            todoist: '지원',
          },
        ],
        [
          {
            feature: '반복 할\u00a0일',
            aido: '지원',
            todomate: '지원(루틴)',
            ticktick: '지원',
            todoist: '지원',
          },
          {
            feature: '달력 보기',
            aido: '주간·월간·연간 보기',
            todomate: '지원',
            ticktick: '연·월·주·여러 날',
            todoist: '캘린더 레이아웃(Pro)',
          },
        ],
        [
          {
            feature: '지원 기기',
            aido: 'iPhone, iPad, Mac(Apple\u00a0실리콘), Android',
            todomate: 'iPhone, iPad, Apple\u00a0Watch, Android, Mac, 웹',
            ticktick: 'iPhone, iPad, Apple\u00a0Watch, Android, Mac, Windows, Linux, 웹',
            todoist: 'iPhone, iPad, Apple Watch, Android, Wear\u00a0OS, Mac, Windows, Linux, 웹',
          },
          {
            feature: '요금 방식',
            aido: '무료 + 프리미엄',
            todomate: '무료 + 앱 내 구매',
            ticktick: '무료 + Premium',
            todoist: '무료 + Pro·Business',
          },
          {
            feature: '습관·집중 타이머',
            aido: '없음',
            todomate: '루틴·뽀모도로',
            ticktick: '습관·뽀모도로',
            todoist: '확인 안 됨',
          },
        ],
      ],
      tableNote:
        '가격은 나라와 스토어, 결제 주기에 따라 달라서 표에 넣지 않았어요. 각 앱의 스토어나 공식 요금 페이지에서 확인해\u00a0주세요.',
      whyTitle: '아이두를 쓰면 좋은 점',
      highlight: {
        title: '친구가 콕 찌르면, 미루던 일도\u00a0시작돼요',
        body: '친구가 공개한 오늘 할\u00a0일을 보고, 아직 끝내지 못한 일을 콕 찔러 응원해요. 댓글과 하트도 남길 수 있고, 보여 줄 할\u00a0일은 하나씩 직접\u00a0골라요.',
        links: [
          { label: '콕 찌르기 사용법', slug: 'nudge' },
          { label: '함께하는 할\u00a0일 사용법', slug: 'shared-todo' },
        ],
      },
      points: [
        {
          title: '말하면 할\u00a0일이 여러 개로\u00a0나뉘어요',
          body: '고양이를 누르고 말하면 AI가 하나씩 나누고 날짜·시간·반복·카테고리까지\u00a0채워요.',
          slug: 'ai-todo',
        },
        {
          title: '끝낸 날마다 실타래가\u00a0감겨요',
          body: '한 주와 한 달, 한 해를 카테고리 색으로 돌아봐요.',
          slug: 'todo-calendar',
        },
        {
          title: '홈 화면에서 바로\u00a0봐요',
          body: '오늘 할\u00a0일, 달력, 올해 위젯이 있어요. iPhone은 잠금 화면에도 오늘 할\u00a0일과 달력을\u00a0둬요.',
          slug: 'widgets',
        },
        {
          title: '날씨에 맞춰 계획을 옮겨요',
          body: '비 소식이 있으면 할\u00a0일을 옮기자고 알려\u00a0줘요.',
          slug: 'weather',
        },
        {
          title: '한 주와 한 달을 돌아봐요',
          body: '달성률과 날마다 끝낸 할\u00a0일을 보고, 다음에 해 볼 것을 하나 받아요. 첫 주간 리포트는 무료, 그다음은\u00a0프리미엄이에요.',
          slug: 'ai-report',
        },
        {
          title: '기본 기능은 무료예요',
          body: '할\u00a0일·달력·반복·친구·콕·댓글·위젯을 무료로 써요. 더 넉넉하게 쓰고 싶을 때만 프리미엄을\u00a0골라요.',
          slug: 'premium',
        },
      ],
      sourcesTitle: '참고한 공식 정보',
      sources: [
        {
          label: '투두메이트 · App Store',
          url: 'https://apps.apple.com/kr/app/id1505220130',
        },
        {
          label: '투두메이트 for desktop · Mac App\u00a0Store',
          url: 'https://apps.apple.com/kr/app/id1567807901',
        },
        { label: 'TickTick · 기능 소개', url: 'https://ticktick.com/features' },
        { label: 'TickTick · 요금', url: 'https://ticktick.com/upgrade' },
        { label: 'TickTick · 다운로드', url: 'https://ticktick.com/download' },
        { label: 'Todoist · 요금', url: 'https://www.todoist.com/pricing' },
        {
          label: 'Todoist · 다운로드',
          url: 'https://www.todoist.com/downloads',
        },
        {
          label: 'Todoist · Ramble 도움말',
          url: 'https://www.todoist.com/help/articles/dictate-to-add-tasks-with-ramble-P1Raq7vVF',
        },
      ],
      disclaimer:
        '투두메이트(todo mate), TickTick, Todoist는 각 회사의 상표이며 아이두와 제휴 관계가 없어요. 위 내용은 확인일 기준 공식 정보로 정리했고 이후 바뀔 수 있어요. 고칠 내용이 있다면 문의 메일로 알려\u00a0주세요.',
      faq: [
        {
          question: '투두메이트와 아이두는 뭐가 달라요?',
          answer:
            '두 앱 모두 친구의 할\u00a0일을 볼 수 있어요. 아이두에는 콕 찌르기 응원, 댓글과 답글, 하트, 말한 내용을 할\u00a0일 여러 개로 나누는 AI, 날씨 브리핑, AI 주간·월간 리포트가\u00a0있어요.',
        },
        {
          question: '다른 곳에 적어 둔 일정과 목록을 옮길 수\u00a0있나요?',
          answer:
            '기기 캘린더에서 고른 일정을 아이두에 할\u00a0일로 복사해요. 원래 일정을 나중에 바꿔도 아이두에 자동으로 반영되지는 않아요. 따로 적어 둔 목록은 한 줄에 하나씩 최대 10개까지 붙여 넣으세요.',
        },
        {
          question: '아이두는 무료인가요?',
          answer:
            '네. 할\u00a0일·달력·반복·친구·콕·댓글·위젯은 무료예요. AI를 넉넉하게 쓰거나 AI 리포트를 계속 받으려면 프리미엄을\u00a0골라요.',
        },
      ],
    },
  },
  en: {
    compare: {
      title: 'To-do apps compared: todo mate, TickTick, Todoist and\u00a0Aido',
      metaTitle: 'To-do apps compared: todo mate, TickTick and Todoist',
      description:
        'Looking for a todo mate alternative? Compare how Aido, todo mate, TickTick and Todoist handle sharing, AI input, calendars and pricing.',
      checkedLabel: 'Official info checked on',
      intro: [
        'Aido lets you keep your own list and share selected tasks with friends. For a workout habit, look at how you can encourage each other. For a team project, compare how each app shares lists or projects.',
        'The table below is based on each app’s official website and App Store listing. Features we couldn’t find on official pages are marked\u00a0“Not found”.',
      ],
      tableTitle: 'Features at a glance',
      tableCaption: 'Aido, todo mate, TickTick and Todoist\u00a0compared',
      featureLabel: 'Feature',
      apps: {
        aido: 'Aido',
        todomate: 'todo mate',
        ticktick: 'TickTick',
        todoist: 'Todoist',
      },
      rowGroups: [
        [
          {
            feature: 'See friends’ to-dos',
            aido: 'Only tasks you share appear in friends’ feeds',
            todomate: 'Follow + feed',
            ticktick: 'Shared lists',
            todoist: 'Shared projects',
          },
          {
            feature: 'Cheers and reactions',
            aido: 'Nudges, comments, hearts',
            todomate: 'Emoji reactions',
            ticktick: 'Not found',
            todoist: 'Not found',
          },
        ],
        [
          {
            feature: 'Speak to create to-dos\u00a0(AI)',
            aido: 'Several to-dos from one go (10 free a\u00a0month)',
            todomate: 'Not found',
            ticktick: 'AI Voice Capture\u00a0(Premium)',
            todoist: 'Ramble (limited on free)',
          },
          {
            feature: 'AI suggestions and\u00a0reports',
            aido: 'Weekly and monthly reports, repeat suggestions\u00a0(Premium)',
            todomate: 'To-do suggestions from\u00a0history',
            ticktick: 'AI Assistant (Premium)',
            todoist: 'Todoist Assist',
          },
        ],
        [
          {
            feature: 'Weather briefing',
            aido: 'Yes',
            todomate: 'Not found',
            ticktick: 'Not found',
            todoist: 'Not found',
          },
          {
            feature: 'Home screen widgets',
            aido: 'Today, Calendar, This\u00a0year',
            todomate: 'Yes',
            ticktick: 'Yes',
            todoist: 'Yes',
          },
        ],
        [
          {
            feature: 'Recurring to-dos',
            aido: 'Yes',
            todomate: 'Yes (routines)',
            ticktick: 'Yes',
            todoist: 'Yes',
          },
          {
            feature: 'Calendar views',
            aido: 'Weekly, monthly and yearly\u00a0views',
            todomate: 'Yes',
            ticktick: 'Year, month, week,\u00a0multi-day',
            todoist: 'Calendar layout (Pro)',
          },
        ],
        [
          {
            feature: 'Platforms',
            aido: 'iPhone, iPad, Mac (Apple silicon),\u00a0Android',
            todomate: 'iPhone, iPad, Apple Watch, Android, Mac,\u00a0web',
            ticktick: 'iPhone, iPad, Apple Watch, Android, Mac, Windows, Linux,\u00a0web',
            todoist: 'iPhone, iPad, Apple Watch, Android, Wear OS, Mac, Windows, Linux,\u00a0web',
          },
          {
            feature: 'Pricing model',
            aido: 'Free + Premium',
            todomate: 'Free + in-app purchases',
            ticktick: 'Free + Premium',
            todoist: 'Free + Pro, Business',
          },
          {
            feature: 'Habits and focus timer',
            aido: 'No',
            todomate: 'Routines, Pomodoro',
            ticktick: 'Habits, Pomodoro',
            todoist: 'Not found',
          },
        ],
      ],
      tableNote:
        'Prices vary by country, store and billing period, so they aren’t listed here. Check each app’s store page or official pricing\u00a0page.',
      whyTitle: 'What you get with\u00a0Aido',
      highlight: {
        title: 'A nudge from a friend gets you\u00a0started',
        body: 'See the to-dos friends share today and nudge the ones that aren’t done yet. Leave comments and hearts too. You choose which of your to-dos to share, one by\u00a0one.',
        links: [
          { label: 'How nudges work', slug: 'nudge' },
          { label: 'How shared to-dos work', slug: 'shared-todo' },
        ],
      },
      points: [
        {
          title: 'Say it once, get several\u00a0to-dos',
          body: 'Tap the cat and talk. AI splits it up and fills in dates, times, repeats and\u00a0categories.',
          slug: 'ai-todo',
        },
        {
          title: 'Finished days wind into\u00a0yarn',
          body: 'Look back on a week, a month or a whole year in your category\u00a0colors.',
          slug: 'todo-calendar',
        },
        {
          title: 'Right on your home\u00a0screen',
          body: 'Add Today, Calendar and This year widgets. On iPhone, Today and Calendar fit on the Lock Screen\u00a0too.',
          slug: 'widgets',
        },
        {
          title: 'Plans that follow the\u00a0weather',
          body: 'When rain is coming, Aido suggests moving your\u00a0to-do.',
          slug: 'weather',
        },
        {
          title: 'Look back on your week and\u00a0month',
          body: 'See how much you finished each day and get one thing to try next. Your first weekly report is free, then it’s\u00a0Premium.',
          slug: 'ai-report',
        },
        {
          title: 'The basics are free',
          body: 'To-dos, the calendar, repeats, friends, nudges, comments and widgets are free. Choose Premium only when you want\u00a0more.',
          slug: 'premium',
        },
      ],
      sourcesTitle: 'Official sources',
      sources: [
        {
          label: 'todo mate · App Store',
          url: 'https://apps.apple.com/kr/app/id1505220130',
        },
        {
          label: 'todo mate for desktop · Mac App\u00a0Store',
          url: 'https://apps.apple.com/kr/app/id1567807901',
        },
        { label: 'TickTick · Features', url: 'https://ticktick.com/features' },
        { label: 'TickTick · Pricing', url: 'https://ticktick.com/upgrade' },
        { label: 'TickTick · Downloads', url: 'https://ticktick.com/download' },
        { label: 'Todoist · Pricing', url: 'https://www.todoist.com/pricing' },
        {
          label: 'Todoist · Downloads',
          url: 'https://www.todoist.com/downloads',
        },
        {
          label: 'Todoist · Ramble help',
          url: 'https://www.todoist.com/help/articles/dictate-to-add-tasks-with-ramble-P1Raq7vVF',
        },
      ],
      disclaimer:
        'todo mate, TickTick and Todoist are trademarks of their respective companies and are not affiliated with Aido. This summary reflects official information as of the date above and may change. If something needs fixing, let us know by\u00a0email.',
      faq: [
        {
          question: 'How is Aido different from todo\u00a0mate?',
          answer:
            'Both let you see friends’ to-dos. Aido adds nudges, comments, replies and hearts, AI that splits what you say into several to-dos, weather briefings, and AI weekly and monthly\u00a0reports.',
        },
        {
          question: 'Can I bring over my existing schedule and\u00a0lists?',
          answer:
            'Aido copies selected events from your device calendar into your to-do list. Later changes to the original events don’t sync. For a list from another app, paste up to 10 tasks at a time, one per line.',
        },
        {
          question: 'Is Aido free?',
          answer:
            'Yes. To-dos, the calendar, repeats, friends, nudges, comments and widgets are free. Choose Premium for more AI and regular AI\u00a0reports.',
        },
      ],
    },
  },
};
