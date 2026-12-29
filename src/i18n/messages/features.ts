import type { AppScreenshotKey } from '@/components/media/data/app-screenshots';
import type { ServiceFeatureId } from '@/features/feature-guides/data/service-features';
import type { FeatureGroupId } from '@/features/feature-guides/domains/feature-guide.model';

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
    iosLabel: string;
    androidLabel: string;
    jumpLabel: string;
    captions: Record<AppScreenshotKey, string>;
    features: Record<
      ServiceFeatureId,
      {
        navigationLabel: string;
        title: string;
        description: string;
        details: string[];
      }
    >;
  };
};

export const featuresMessages: Localized<FeaturesMessages> = {
  ko: {
    featureHub: {
      title: '아이두 기능 소개',
      metaTitle: '아이두 사용법: 말로 할\u00a0일 만들기부터 달력·위젯·친구까지',
      description:
        '아이두는 말한 내용을 할\u00a0일로 바꾸고 주·월·년 달력에 모아 주는 앱이에요. 회의는 녹음하면 요약과 할\u00a0일로 정리되고, 위젯으로 홈 화면에서도 볼 수 있어요.',
      summaryTitle: '어떤 일부터 해 볼까요?',
      summary: [
        {
          title: '고양이에게 말해요',
          body: '떠오르는 일을 한꺼번에 말하면 AI가 할\u00a0일로 나누고 날짜와 카테고리까지\u00a0채워요.',
        },
        {
          title: '친구와 함께 끝내요',
          body: '친구의 할\u00a0일을 보고 콕 찔러 응원해요. 댓글과 하트도\u00a0주고받아요.',
        },
        {
          title: '끝낸 일이 실로 감겨요',
          body: '할\u00a0일을 끝내면 달력에 카테고리 색 실이 감겨요. 한 해도 한눈에\u00a0보여요.',
        },
      ],
      groups: {
        plan: {
          title: '할\u00a0일과 달력',
          hand: '끝낼 때마다 실이 감겨요',
          body: '주·월·년 달력으로 계획하고, 반복할\u00a0일은 한 번만 적어요. 위젯으로 홈 화면에서도\u00a0봐요.',
        },
        voice: {
          title: '말하기와 녹음',
          hand: '고양이를 누르고 말해요',
          body: '짧은 말은 할\u00a0일로, 긴 회의는 요약과 할\u00a0일로 정리해요.',
        },
        friends: {
          title: '친구와 함께',
          hand: '미루면 콕, 함께하면 쭉',
          body: '친구의 할\u00a0일을 보고 콕으로 응원하고, 댓글과 하트를 주고받아요. 초대하면 발자국이\u00a0찍혀요.',
        },
        daily: {
          title: '하루 챙기기',
          hand: '깜빡해도 괜찮아요',
          body: '미리 알림과 날씨, AI 리포트로 오늘과 이번 주를\u00a0챙겨요.',
        },
        me: {
          title: '나답게, 넉넉하게',
          hand: '고양이를 하나씩 모아요',
          body: '배지를 모으고 테마와 글자 크기를 골라요. 더 넉넉하게 쓰고 싶다면 프리미엄도\u00a0있어요.',
        },
      },
      premiumBadge: '프리미엄',
      screensTitle: '실제 화면으로 둘러보기',
      screensDescription: 'iPhone과 Android에서 찍은 화면이에요.',
      compareTitle: '다른 할\u00a0일 앱과 뭐가 다를까요?',
      compareBody: '친구 응원부터 AI와 날씨까지, 다른 할\u00a0일 앱과 나란히\u00a0비교했어요.',
      compareLink: '할\u00a0일 앱 비교 보기',
      faq: [
        {
          question: '아이두는 어떤 앱인가요?',
          answer:
            '말로 할\u00a0일을 적고 친구와 서로 응원하는 AI 투두 플래너예요. iPhone·iPad·Mac(Apple 실리콘)·Android에서\u00a0써요.',
        },
        {
          question: '혼자 써도 괜찮나요?',
          answer:
            '네. 할\u00a0일·달력·반복·위젯·말하기·녹음·알림을 친구 없이도 모두 쓸 수\u00a0있어요.',
        },
        {
          question: '무료로 쓸 수 있나요?',
          answer:
            '네. 할\u00a0일·달력·반복·위젯·댓글·날씨는 무료예요. 말로 할\u00a0일 만들기는 월 10번, 녹음 정리는 월 3번까지 무료로\u00a0써요.',
        },
        {
          question: '메모 탭은 어디로 갔나요?',
          answer:
            '2.0.0에서 없어졌어요. 쓰던 메모는 그대로 있고, 마이 > 메모 내보내기에서 글로 내보낼 수\u00a0있어요.',
        },
        {
          question: '내 할\u00a0일은 안전한가요?',
          answer:
            '비공개 할\u00a0일은 나만 봐요. AI에 보내기 전에 동의를 받고, 이름·이메일·친구 정보는 보내지\u00a0않아요.',
        },
      ],
    },
    services: {
      screenshotNote:
        '실제 iPhone과 Android 앱을 예시 계정으로 찍었어요. 이름과 할\u00a0일도\u00a0예시예요.',
      iosLabel: 'iPhone',
      androidLabel: 'Android',
      jumpLabel: '보고 싶은 기능으로 이동',
      captions: {
        friend: '친구의 달력과 할\u00a0일',
        comments: '할\u00a0일에 달린 댓글',
        week: '주간 달력과 오늘 할\u00a0일',
        year: '열두 달이 보이는 연간 달력',
        speak: '듣는 동안 보이는 말풍선',
        split: 'AI가 나눈 할\u00a0일 고르기',
        recording: '회의 요약과 핵심',
        recordingTodos: '녹음에서 찾은 할\u00a0일',
        weather: '맑은 날의 날씨 화면',
        androidWeather: '비와 겹치는 할\u00a0일 안내',
        report: 'AI 주간 리포트',
        badges: '모은 고양이 배지',
      },
      features: {
        friends: {
          navigationLabel: '친구',
          title: '친구의 하루를 보고 응원해요',
          description: '공개한 할\u00a0일만 친구에게 보여요.',
          details: [
            '할\u00a0일 옆 발바닥을 눌러 콕 찔러요.',
            '댓글과 답글, 하트로 이야기를\u00a0나눠요.',
            '친구는 5명까지 무료로 함께해요.',
          ],
        },
        planning: {
          navigationLabel: '달력',
          title: '오늘부터 한 해까지',
          description: '끝낸 할\u00a0일이 카테고리 색 실로 감겨요.',
          details: [
            '주·월·년을 눌러 바꿔 봐요.',
            '감긴 실은 끝낸 일, 풀린 실은 남은 일이에요.',
            '어제 못 끝낸 일은 한 번에 오늘로\u00a0가져와요.',
          ],
        },
        ai: {
          navigationLabel: '말하기',
          title: '고양이를 누르고 말해요',
          description: '여러 일을 이어서 말해도 AI가 하나씩 나눠요.',
          details: [
            '날짜와 시간, 반복, 카테고리까지\u00a0채워요.',
            '확인하고 필요한 것만 추가해요.',
            '무료는 월 10번, 프리미엄은 월 1,000번까지\u00a0써요.',
          ],
        },
        recordings: {
          navigationLabel: '녹음',
          title: '긴 회의는 길게 눌러 녹음해요',
          description: '끝나면 요약과 핵심, 할\u00a0일로 정리해요.',
          details: [
            '정리하는 동안 화면을 닫아도 알림으로\u00a0알려 줘요.',
            '소리는 녹음한 휴대폰에만 있어요.',
            '무료는 월 3번, 한 번에 3분까지\u00a0써요.',
          ],
        },
        weather: {
          navigationLabel: '날씨',
          title: '비와 겹치는 할\u00a0일을 미리 봐요',
          description: '오늘 할\u00a0일마다 그 시간의 날씨가 보여요.',
          details: [
            '비가 겹치면 비가 덜 오는 시간으로\u00a0옮겨요.',
            '시간별·10일 예보도 함께 봐요.',
            '위치를 허용하지 않아도 할\u00a0일은 그대로\u00a0써요.',
          ],
        },
        insights: {
          navigationLabel: '리포트와 배지',
          title: '한 주를 돌아보고 고양이를 만나요',
          description: '꾸준히 끝낸 기록이 리포트와 배지로 남아요.',
          details: [
            '첫 AI 주간 리포트는 무료예요.',
            '리포트가 다음 주에 해 볼 일도\u00a0알려 줘요.',
            '고양이 배지는 모두 아홉 개예요.',
          ],
        },
      },
    },
  },
  en: {
    featureHub: {
      title: 'Aido features',
      metaTitle: 'How to use Aido: voice to-dos, calendar, widgets and friends',
      description:
        'Aido turns what you say into to-dos and keeps them on week, month and year calendars. Record a meeting for a summary with to-dos, and add widgets to your home screen.',
      summaryTitle: 'What would you like to do first?',
      summary: [
        {
          title: 'Talk to the cat',
          body: 'Say everything on your mind at once. AI splits it into to-dos and fills in dates and\u00a0categories.',
        },
        {
          title: 'Finish with friends',
          body: 'See a friend’s to-dos and give them a nudge. Trade comments and hearts\u00a0too.',
        },
        {
          title: 'Wind your days into yarn',
          body: 'Finish a to-do and its category color winds onto your calendar. See your whole year at\u00a0once.',
        },
      ],
      groups: {
        plan: {
          title: 'To-dos and calendar',
          hand: 'Every finish winds the yarn',
          body: 'Plan by week, month or year and write repeats just once. Widgets bring it to your home\u00a0screen.',
        },
        voice: {
          title: 'Voice and recordings',
          hand: 'Tap the cat and talk',
          body: 'A few words become to-dos. A long meeting becomes a summary with\u00a0to-dos.',
        },
        friends: {
          title: 'With friends',
          hand: 'A nudge keeps you going',
          body: 'See friends’ to-dos, cheer them on with nudges, and swap comments and hearts. Invite friends to collect paw\u00a0prints.',
        },
        daily: {
          title: 'Every day',
          hand: 'Forgetful? That’s okay',
          body: 'Reminders, weather and AI reports look after today and this\u00a0week.',
        },
        me: {
          title: 'Make it yours',
          hand: 'Meet the cats one by one',
          body: 'Collect badges and choose your theme and text size. Go Premium when you want\u00a0more.',
        },
      },
      premiumBadge: 'Premium',
      screensTitle: 'Look around with real\u00a0screens',
      screensDescription: 'Captured on iPhone and Android.',
      compareTitle: 'How is Aido different?',
      compareBody:
        'From friend nudges to AI and weather, see Aido side by side with other to-do\u00a0apps.',
      compareLink: 'Compare to-do apps',
      faq: [
        {
          question: 'What is Aido?',
          answer:
            'An AI to-do planner where you add to-dos by voice and cheer friends on. It runs on iPhone, iPad, Mac (Apple silicon) and\u00a0Android.',
        },
        {
          question: 'Can I use it on my own?',
          answer:
            'Yes. To-dos, the calendar, repeats, widgets, voice, recordings and reminders all work without\u00a0friends.',
        },
        {
          question: 'Is it free?',
          answer:
            'Yes. To-dos, the calendar, repeats, widgets, comments and weather are free. You also get 10 AI to-dos and 3 recording summaries a month for\u00a0free.',
        },
        {
          question: 'Where did the Memos tab go?',
          answer:
            'It was removed in 2.0.0. Your memos are safe, and you can save them as text in Me > Export\u00a0memos.',
        },
        {
          question: 'Are my to-dos safe?',
          answer:
            'Private to-dos are only visible to you. We ask before anything is sent to AI, and never send your name, email or friend\u00a0information.',
        },
      ],
    },
    services: {
      screenshotNote:
        'Captured in the real iPhone and Android apps with sample accounts. Names and to-dos are examples\u00a0too.',
      iosLabel: 'iPhone',
      androidLabel: 'Android',
      jumpLabel: 'Jump to a feature',
      captions: {
        friend: 'A friend’s calendar and to-dos',
        comments: 'Comments on a to-do',
        week: 'Weekly calendar and today’s to-dos',
        year: 'All twelve months in one view',
        speak: 'The speech bubble while Aido listens',
        split: 'Choosing from the to-dos AI found',
        recording: 'A meeting summary and key points',
        recordingTodos: 'To-dos found in a recording',
        weather: 'Weather on a clear day',
        androidWeather: 'To-dos that overlap with rain',
        report: 'A weekly AI report',
        badges: 'Cat badges collected so far',
      },
      features: {
        friends: {
          navigationLabel: 'Friends',
          title: 'See a friend’s day and cheer them on',
          description: 'Friends only see the to-dos you make public.',
          details: [
            'Tap the paw next to a to-do to nudge.',
            'Talk in comments, replies and hearts.',
            'Add up to 5 friends for free.',
          ],
        },
        planning: {
          navigationLabel: 'Calendar',
          title: 'From today to the whole year',
          description: 'Finished to-dos wind into yarn in their category colors.',
          details: [
            'Tap W, M or Y to switch views.',
            'Wound yarn is done. Loose yarn is still left.',
            'Move yesterday’s leftovers to today in one\u00a0tap.',
          ],
        },
        ai: {
          navigationLabel: 'Voice',
          title: 'Tap the cat and talk',
          description: 'Say several things in a row and AI splits them up.',
          details: [
            'Dates, times, repeats and categories fill\u00a0in.',
            'Check them and add only what you need.',
            'Use it 10 times a month for free, or up to 1,000 with\u00a0Premium.',
          ],
        },
        recordings: {
          navigationLabel: 'Recordings',
          title: 'Press and hold to record a meeting',
          description: 'You get a summary, key points and to-dos.',
          details: [
            'Close the screen and Aido tells you when it’s\u00a0ready.',
            'Audio stays on the phone you recorded\u00a0with.',
            'Record 3 times a month for free, up to 3 minutes\u00a0each.',
          ],
        },
        weather: {
          navigationLabel: 'Weather',
          title: 'See when rain overlaps a to-do',
          description: 'Each of today’s to-dos shows the weather at that time.',
          details: [
            'If it’s going to rain, move it to a time with less\u00a0rain.',
            'Check hourly and 10-day forecasts\u00a0too.',
            'To-dos work just the same without location\u00a0access.',
          ],
        },
        insights: {
          navigationLabel: 'Reports and badges',
          title: 'Look back on your week and meet the cats',
          description: 'What you finish turns into reports and badges.',
          details: [
            'Your first weekly AI report is\u00a0free.',
            'It suggests something to try next\u00a0week.',
            'There are nine cat badges to\u00a0collect.',
          ],
        },
      },
    },
  },
};
