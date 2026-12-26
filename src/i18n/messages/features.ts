import type { FeatureGroupId } from '@/features/feature-guides/data/feature-guides';
import type { ServiceFeatureId } from '@/features/feature-guides/data/service-features';

import type { Localized } from '../config';

type FeatureHubContent = {
  title: string;
  metaTitle: string;
  description: string;
  summaryTitle: string;
  summary: { title: string; body: string }[];
  groups: Record<FeatureGroupId, { title: string; hand: string; body: string }>;
  premiumBadge: string;
  screensTitle: string;
  screensDescription: string;
  compareTitle: string;
  compareBody: string;
  compareLink: string;
  faq: { question: string; answer: string }[];
};

export type FeaturesMessages = {
  featureHub: FeatureHubContent;
  services: {
    screenshotNote: string;
    premiumLabel: string;
    sampleLabel: string;
    iosLabel: string;
    androidLabel: string;
    jumpLabel: string;
    features: Record<
      ServiceFeatureId,
      {
        navigationLabel: string;
        title: string;
        description: string;
        details: string[];
        captions: string[];
      }
    >;
  };
};

export const featuresMessages: Localized<FeaturesMessages> = {
  ko: {
    featureHub: {
      title: '아이두 기능 소개',
      metaTitle: '아이두 사용법: AI로 할\u00a0일 만들기부터 친구와 공유하기까지',
      description:
        '아이두는 메모와 음성을 할\u00a0일로 바꾸고 일정을 달력에 모아 주는 앱이에요. 바쁜 날에는 음성으로 여러 일을 한 번에 적고 매주 하는 일은 반복으로 설정하세요.',
      summaryTitle: '어떤 일부터 해 볼까요?',
      summary: [
        {
          title: '긴 메모를 할\u00a0일로 나눠요',
          body: '회의 메모에서 AI가 할\u00a0일을 찾아요. 날짜와 시간을 확인하고 내가 할 일만 골라 추가해요.',
        },
        {
          title: '친구와 함께라서 끝까지',
          body: '친구의 할\u00a0일을 보고 콕 찔러 응원해요. 댓글과 하트가 오가면 미루던 일도\u00a0시작돼요.',
        },
        {
          title: '놓치지 않게 챙겨요',
          body: '아침에는 오늘 할\u00a0일을 확인하고 저녁에는 남은 일을 챙겨요. 산책을 계획한 날은 날씨 브리핑도 확인하세요.',
        },
      ],
      groups: {
        plan: {
          title: '할\u00a0일 쓰기',
          hand: '적고, 말하면 끝',
          body: '할\u00a0일과 달력으로 계획하고, 반복할\u00a0일은 한 번만 정해요. 말 한마디면 AI가 할\u00a0일로\u00a0정리해요.',
        },
        memo: {
          title: '메모와 AI',
          hand: '생각은 메모에, 할\u00a0일은 AI가',
          body: '아직 계획이 아닌 생각은 메모에 적어 두고, 필요할 때 AI가 할\u00a0일로\u00a0나눠요.',
        },
        friends: {
          title: '친구와 함께',
          hand: '미루면 콕, 함께하면 쭉',
          body: '친구의 할\u00a0일을 보고 콕으로 응원하고, 댓글과 하트를 주고받아요. 초대하면 발자국이\u00a0찍혀요.',
        },
        daily: {
          title: '하루 챙기기',
          hand: '깜빡해도 괜찮아요',
          body: '리마인드와 알림함, 날씨 브리핑, AI 리포트로 오늘과 이번 주를\u00a0챙겨요.',
        },
        me: {
          title: '나답게, 넉넉하게',
          hand: '고양이와 함께 나만의 아이두',
          body: '고양이 앱 아이콘과 테마, 글꼴 크기로 꾸미고, 필요하면 프리미엄으로 넉넉하게\u00a0써요.',
        },
      },
      premiumBadge: '프리미엄',
      screensTitle: '실제 화면으로 둘러보기',
      screensDescription: 'iPhone과 Android에서 찍은 실제 화면으로 기능을 하나씩\u00a0살펴봐요.',
      compareTitle: '다른 할\u00a0일 앱과 뭐가 다를까요?',
      compareBody:
        '친구 응원부터 AI, 날씨 브리핑까지. 아이두에 있는 기능을 다른 할\u00a0일 앱과 나란히\u00a0비교했어요.',
      compareLink: '할\u00a0일 앱 비교 보기',
      faq: [
        {
          question: '아이두는 어떤 앱인가요?',
          answer:
            '친구와 할\u00a0일을 공유하고 서로 응원하는 AI 투두 플래너예요. iPhone·iPad·Mac(Apple 실리콘)·Android에서\u00a0써요.',
        },
        {
          question: '혼자 써도 괜찮나요?',
          answer:
            '네. 친구 없이도 할\u00a0일·달력·반복·메모·AI 정리·리마인드를 모두 쓸 수 있어요. 친구를 더하면 콕과 댓글로 응원을\u00a0주고받아요.',
        },
        {
          question: '무료로 쓸 수 있나요?',
          answer:
            '네. 할\u00a0일·달력·반복·메모·친구·콕·댓글·위젯은 무료예요. AI를 더 넉넉하게 쓰거나 AI 리포트를 받고 싶다면 프리미엄을\u00a0골라요.',
        },
        {
          question: '내 할\u00a0일과 메모는 안전한가요?',
          answer:
            '비공개 할\u00a0일과 메모는 나만 봐요. AI에 보내기 전에 동의를 받고, 이름·이메일·친구 정보는 AI에 보내지\u00a0않아요.',
        },
      ],
    },
    services: {
      screenshotNote:
        '실제 iOS와 Android 앱을 예시 계정으로 촬영했어요. 이름과 할\u00a0일은 소개를 위한\u00a0예시예요.',
      premiumLabel: '프리미엄',
      sampleLabel: '예시 화면',
      iosLabel: 'iPhone',
      androidLabel: 'Android',
      jumpLabel: '보고 싶은 기능으로 이동',
      features: {
        planning: {
          navigationLabel: '캘린더',
          title: '오늘부터 한 달까지 한눈에',
          description: '주간·월간 캘린더에서 나의 속도로 계획을 세워요.',
          details: [
            '날짜를 눌러 할\u00a0일을 확인하고, 오늘 버튼으로\u00a0돌아와요.',
            '카테고리 색으로 계획을 구분하고, 마친 날에는 작은 발자국을\u00a0남겨요.',
          ],
          captions: ['주간 캘린더와 오늘의 할\u00a0일', '월간 캘린더의 날짜별 계획'],
        },
        todos: {
          navigationLabel: '할\u00a0일',
          title: '큰일도 작은 단계부터',
          description: '날짜와 시간을 정하고 반복 일정과 하위 할\u00a0일을\u00a0더해요.',
          details: [
            '하위 할\u00a0일로 해야 할\u00a0일을 차근차근 나눠요.',
            '매일·주중·주말·격주·매월이나 원하는 요일에 반복해요.',
            '할\u00a0일마다 공개 범위를 골라 나만의 계획도 간직해요.',
          ],
          captions: ['할\u00a0일 상세와 하위 할\u00a0일', '반복할 요일과 기간 선택'],
        },
        notes: {
          navigationLabel: '메모',
          title: '아직 계획이 아닌 생각도 괜찮아요',
          description: '떠오른 생각을 메모해 두고, 준비가 되면 할\u00a0일로\u00a0옮겨요.',
          details: [
            '자주 보는 메모는 고정하고, 원하는 순서로 정리해요.',
            '메모를 한 개의 할\u00a0일로 바꾸거나, AI로 여러 할\u00a0일로\u00a0나눠요.',
          ],
          captions: ['고정 메모와 메모 목록', '메모 상세와 할\u00a0일로 바꾸기'],
        },
        ai: {
          navigationLabel: 'AI 할\u00a0일',
          title: '생각나는 대로 말하거나 적어 두세요',
          description: '길게 말하거나 적어 둔 메모를 AI가 할\u00a0일 여러 개로\u00a0나눠요.',
          details: [
            '말로 할\u00a0일 만들기: 말하면 AI가 날짜·시간·반복까지 채워\u00a0나눠요.',
            '메모에서 ‘AI로 할\u00a0일 나누기’를 누르면 같은 화면에서 골라\u00a0추가해요.',
            '무료는 월 10회, 프리미엄은 월 1,000회까지 쓰고, 남은 횟수는 AI 칩에서\u00a0보여요.',
          ],
          captions: [
            '말한 내용을 AI가 나눈 할\u00a0일 고르기',
            '메모를 AI가 할\u00a0일 4개로 나눈 결과',
          ],
        },
        friends: {
          navigationLabel: '친구',
          title: '친구와 할\u00a0일을 나누고 응원해요',
          description: '공개한 할\u00a0일을 친구와 나누고 콕과 댓글로 서로\u00a0응원해요.',
          details: [
            '이름이나 고유 해시태그로 친구를 찾고 연결해요.',
            '친구의 할\u00a0일에 콕을 보내거나 댓글과 답글로 이야기를\u00a0나눠요.',
            '보낸 콕은 따로 모아 확인할 수 있어요.',
          ],
          captions: ['친구의 캘린더와 할\u00a0일', '내가 보낸 콕 목록'],
        },
        nudges: {
          navigationLabel: '콕과 답장',
          title: '콕에 답하고 완료 소식을 전해요',
          description: '받은 콕에 내 마음을 답하고, 할\u00a0일을 마친 뒤 고마움을\u00a0전해요.',
          details: [
            '시작할게, 응원 고마워, 조금 뒤에 할게. 지금 마음에 맞는 답장을\u00a0골라요.',
            '응원해 준 친구들을 확인하고, 완료 소식과 고마운 마음을 함께\u00a0전해요.',
            '답장만으로 할\u00a0일이 완료되지는 않아요.',
          ],
          captions: ['친구가 보낸 콕과 세 가지 답장', '응원해 준 친구들에게 고마움 전하기'],
        },
        notifications: {
          navigationLabel: '알림',
          title: '친구의 마음과 내 일정, 한곳에서',
          description: '알림을 살펴보고 필요한 화면으로 자연스럽게 이동해요.',
          details: [
            '친구 소식과 콕은 친구 탭에 모아봐요.',
            '아침·저녁 리마인더와 날씨 알림 시간을 나의 하루에\u00a0맞춰요.',
            '받고 싶은 알림과 광고성 알림 동의는 직접 관리해요.',
          ],
          captions: ['친구 소식을 모은 알림 목록', '내 시간에 맞춘 리마인더 설정'],
        },
        weather: {
          navigationLabel: '날씨',
          title: '나가기 전에 날씨도 살펴요',
          description: '할\u00a0일을 확인하면서 현재 위치의 날씨도 함께 봐요.',
          details: [
            '홈의 날씨 버튼에서 자세한 시간별·10일 예보를\u00a0열어요.',
            '위치 권한은 선택할 수 있고, 날씨가 준비되지 않아도 할\u00a0일은 계속 쓸 수\u00a0있어요.',
            '해외에서도 그곳의 날씨를 볼 수 있고, 아이두 브리핑이 오늘 할\u00a0일과 날씨를 맞춰\u00a0알려줘요.',
          ],
          captions: ['현재 날씨와 시간별 예보', 'Android 날씨 화면'],
        },
        widgets: {
          navigationLabel: '위젯',
          title: '홈 화면에서 오늘 할\u00a0일을 봐요',
          description: '작은 진행 상황부터 주간 달력까지, 홈 화면 크기에 맞게\u00a0골라요.',
          details: [
            '작은 위젯은 완료 수, 진행률, 연속 기록을\u00a0보여줘요.',
            '중간 위젯은 오늘 할\u00a0일을, 큰 위젯은 주간 달력과 목록을 함께\u00a0보여줘요.',
            '할\u00a0일을 누르면 앱에서 확인하고, 만들기 버튼으로 새 할\u00a0일을\u00a0시작해요.',
            '위젯 갱신 시점은 기기와 운영체제에 따라 달라질 수\u00a0있어요.',
          ],
          captions: [
            'iPhone 홈 화면의 아이두 위젯',
            'Android의 주간 달력 위젯',
            'Android의 작은·중간 위젯',
          ],
        },
        insights: {
          navigationLabel: '리포트와 제안',
          title: '기록을 돌아보고 다음 계획을 세워요',
          description: 'AI 리포트와 반복 제안으로 나에게 맞는 흐름을\u00a0찾아요.',
          details: [
            '주간·월간 리포트에서 달성률 변화와 날마다 끝낸 할\u00a0일, 주로 끝낸 시간을 차트로\u00a0봐요.',
            '자주 하는 할\u00a0일은 최근 2주 기록을 이유로 AI가 반복 할\u00a0일로\u00a0제안해요.',
            '아래 화면은 무료로 미리 보는 예시 리포트와 예시 제안이에요.',
          ],
          captions: [
            '달성률 변화와 날마다 끝낸 할\u00a0일',
            '이유와 함께 오는 반복 할\u00a0일 제안',
          ],
        },
        personal: {
          navigationLabel: '나만의 아이두',
          title: '나의 고양이, 나의 아이두',
          description: '마이 페이지에서 프로필과 나에게 편한 화면을\u00a0고르세요.',
          details: [
            '아홉 가지 고양이 프로필 중 나를 닮은 친구를\u00a0골라요.',
            '라이트 모드나 다크 모드를 고르고 글자 크기와 앱 언어를\u00a0설정해요.',
            '프리미엄에서는 iOS와 Android 앱 아이콘도 바꿀 수\u00a0있어요.',
          ],
          captions: [
            '아홉 고양이 중 프로필 선택',
            '기기 홈 화면의 앱 아이콘 선택',
            '다크 모드로 보는 오늘의 할\u00a0일',
          ],
        },
      },
    },
  },
  en: {
    featureHub: {
      title: 'Aido features',
      metaTitle: 'How to use Aido: AI planning, recurring tasks and sharing',
      description:
        'Aido turns notes and speech into tasks you can plan on a calendar. Learn how to capture a busy day by voice, repeat a weekly routine and share tasks with friends.',
      summaryTitle: 'What would you like to do first?',
      summary: [
        {
          title: 'Turn notes into tasks',
          body: 'Let AI find the action items in your meeting notes. Check the dates and times, then add only the tasks you took on.',
        },
        {
          title: 'Finish with friends',
          body: 'See what your friends are working on and nudge them along. Comments and hearts make it easier to get\u00a0started.',
        },
        {
          title: 'Nothing slips through',
          body: 'Review today’s tasks in the morning and see what’s left in the evening. Going for a walk? Check the weather briefing before you leave.',
        },
      ],
      groups: {
        plan: {
          title: 'Planning',
          hand: 'Write it, say it, done',
          body: 'Plan with to-dos and a calendar, set repeats once, and let AI turn what you say into\u00a0to-dos.',
        },
        memo: {
          title: 'Notes and AI',
          hand: 'Ideas in notes, tasks by\u00a0AI',
          body: 'Keep thoughts that aren’t plans yet in notes, and let AI split them into to-dos when you’re\u00a0ready.',
        },
        friends: {
          title: 'With friends',
          hand: 'A nudge keeps you going',
          body: 'See friends’ to-dos, cheer them on with nudges, and swap comments and hearts. Invite friends to collect paw\u00a0prints.',
        },
        daily: {
          title: 'Every day',
          hand: 'Forgetful? That’s okay',
          body: 'Reminders, notifications, weather briefings and AI reports look after today and this\u00a0week.',
        },
        me: {
          title: 'Make it yours',
          hand: 'Your own Aido, with cats',
          body: 'Customize with cat app icons, themes and text size, and go Premium when you want\u00a0more.',
        },
      },
      premiumBadge: 'Premium',
      screensTitle: 'Look around with real\u00a0screens',
      screensDescription:
        'Explore each feature through real screens captured on iPhone and\u00a0Android.',
      compareTitle: 'How is Aido different?',
      compareBody:
        'From friend nudges to AI and weather briefings, see Aido’s features side by side with other to-do\u00a0apps.',
      compareLink: 'Compare to-do apps',
      faq: [
        {
          question: 'What is Aido?',
          answer:
            'An AI to-do planner for sharing to-dos with friends and cheering each other on. It runs on iPhone, iPad, Mac (Apple silicon) and\u00a0Android.',
        },
        {
          question: 'Can I use it on my own?',
          answer:
            'Yes. To-dos, the calendar, repeats, notes, AI planning and reminders all work without friends. Add friends to trade nudges and\u00a0comments.',
        },
        {
          question: 'Is it free?',
          answer:
            'Yes. To-dos, the calendar, repeats, notes, friends, nudges, comments and widgets are free. Choose Premium for more AI and AI\u00a0reports.',
        },
        {
          question: 'Are my to-dos and notes\u00a0safe?',
          answer:
            'Private to-dos and notes are only visible to you. We ask before anything is sent to AI, and your name, email and friend information are never sent to\u00a0AI.',
        },
      ],
    },
    services: {
      screenshotNote:
        'Captured in the real iOS and Android apps with example accounts. Names and plans are sample\u00a0data.',
      premiumLabel: 'Premium',
      sampleLabel: 'Example screens',
      iosLabel: 'iPhone',
      androidLabel: 'Android',
      jumpLabel: 'Jump to a feature',
      features: {
        planning: {
          navigationLabel: 'Calendar',
          title: 'Start with today. See the whole month.',
          description: 'Make room for your plans in weekly and monthly calendars.',
          details: [
            'Tap a date to see its to-dos, then return with\u00a0Today.',
            'Category colors keep plans clear. A little paw print marks a day you finished.',
          ],
          captions: ['Weekly calendar and today’s\u00a0to-dos', 'A month of plans at a glance'],
        },
        todos: {
          navigationLabel: 'To-dos',
          title: 'Big plans, small steps',
          description: 'Give a to-do a date, time, repeat schedule and subtasks.',
          details: [
            'Break a plan into subtasks you can work\u00a0through.',
            'Repeat daily, on weekdays or weekends, every 2 weeks, monthly, or on days you choose.',
            'Choose who can see each to-do. Some plans can stay just\u00a0yours.',
          ],
          captions: ['To-do details and subtasks', 'Choosing repeat days and a date range'],
        },
        notes: {
          navigationLabel: 'Notes',
          title: 'A thought doesn’t need to be a plan yet',
          description: 'Keep a note for now. Turn it into a to-do when you’re\u00a0ready.',
          details: [
            'Pin the notes you return to and arrange them your\u00a0way.',
            'Turn a note into one to-do, or let AI split it into\u00a0several.',
          ],
          captions: ['Pinned notes and your notes list', 'A note, ready to become a\u00a0to-do'],
        },
        ai: {
          navigationLabel: 'AI to-dos',
          title: 'Say it or jot it down as you\u00a0think',
          description: 'AI splits what you say or a note you wrote into several\u00a0to-dos.',
          details: [
            'Speak to add: talk, and AI splits it into to-dos with dates, times and repeats filled\u00a0in.',
            'Tap Split into to-dos with AI on a note and pick what to add on the same\u00a0screen.',
            'Free includes 10 a month and Premium up to 1,000 a month. The AI chip shows uses\u00a0left.',
          ],
          captions: [
            'Picking from the to-dos AI split from what you\u00a0said',
            'A note AI split into 4\u00a0to-dos',
          ],
        },
        friends: {
          navigationLabel: 'Friends',
          title: 'A little company for your day',
          description: 'Share to-dos with friends with nudges and comments.',
          details: [
            'Find friends by name or their unique\u00a0hashtag.',
            'Send a nudge or leave comments and replies on a friend’s\u00a0to-do.',
            'Keep track of your encouragement in Sent\u00a0nudges.',
          ],
          captions: ['A friend’s calendar and shared\u00a0to-dos', 'The nudges you’ve sent'],
        },
        nudges: {
          navigationLabel: 'Encouragement',
          title: 'A reply for now. A little thanks when you’re\u00a0done.',
          description: 'Reply to a nudge, then share your thanks after finishing a\u00a0to-do.',
          details: [
            'Choose the reply that fits: I’ll get started, thanks for cheering me on, or I’ll do it\u00a0later.',
            'See who encouraged you and send the good news with your\u00a0thanks.',
            'Sending a reply does not complete the\u00a0to-do.',
          ],
          captions: [
            'A friend’s nudge and three ways to\u00a0reply',
            'Saying thanks to friends who cheered you\u00a0on',
          ],
        },
        notifications: {
          navigationLabel: 'Notifications',
          title: 'Friendly news and gentle reminders',
          description: 'Find what matters in your notifications and open the right\u00a0screen.',
          details: [
            'Keep friends’ updates and nudges together in the Friends\u00a0tab.',
            'Set morning, evening and weather reminder times around your\u00a0day.',
            'Choose which alerts you want, including promotional notification\u00a0consent.',
          ],
          captions: ['Friends’ updates in Notifications', 'Reminders set to your own schedule'],
        },
        weather: {
          navigationLabel: 'Weather',
          title: 'A quick look at the sky, before you go',
          description: 'Check the weather for your location alongside your\u00a0plans.',
          details: [
            'Open hourly and 10-day forecasts from the weather button at\u00a0home.',
            'Location access is your choice. To-dos keep working while weather is unavailable.',
            'Weather works anywhere in the world, and Aido briefing matches today’s to-dos with the\u00a0forecast.',
          ],
          captions: ['Current weather and hourly forecasts', 'Weather in the Android app'],
        },
        widgets: {
          navigationLabel: 'Widgets',
          title: 'Today at a glance, right on your home\u00a0screen',
          description: 'Choose a small progress view or a calendar with room for your\u00a0plans.',
          details: [
            'Small widgets show completed to-dos, progress and your\u00a0streak.',
            'Medium widgets show today’s to-dos. Large widgets add a weekly calendar.',
            'Tap a to-do to open it in Aido, or start a new one with the add\u00a0button.',
            'Widget refresh timing depends on your device and operating\u00a0system.',
          ],
          captions: [
            'Aido widgets on an iPhone home\u00a0screen',
            'The weekly calendar widget on Android',
            'Small and medium widgets on Android',
          ],
        },
        insights: {
          navigationLabel: 'Reports & suggestions',
          title: 'Look back on your days. Find your next\u00a0step.',
          description: 'Find what works for you with AI reports and repeat\u00a0suggestions.',
          details: [
            'Weekly and monthly reports chart your completion change, what you finished each day and when you usually\u00a0finish.',
            'AI suggests turning to-dos you do often into repeating to-dos, with your last 2 weeks as the\u00a0reason.',
            'The screens below are the sample report and sample suggestions you can preview for\u00a0free.',
          ],
          captions: [
            'Your completion change and each\u00a0day',
            'Repeat suggestions that show\u00a0why',
          ],
        },
        personal: {
          navigationLabel: 'Make it yours',
          title: 'Your cat. Your Aido.',
          description: 'Make the app feel like you from My\u00a0Page.',
          details: [
            'Choose your profile from nine different\u00a0cats.',
            'Set light or dark mode, text size and your app language.',
            'Premium also lets you change the app icon on iOS and\u00a0Android.',
          ],
          captions: [
            'Choosing a profile from nine cats',
            'Choosing an icon for your home\u00a0screen',
            'Today’s to-dos in dark mode',
          ],
        },
      },
    },
  },
};
