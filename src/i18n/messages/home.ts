import type { ProfileCatKey } from '@/lib/profile-cats';

import type { Localized } from '../config';

/** 하루의 한 장면. time은 시각, moment는 그때의 상황이다. */
type DayScene = {
  time: string;
  moment: string;
  title: string;
  description: string;
  screenAlt: string;
};

export type AiExample = { input: string; title: string; date: string; time: string };

export type NudgeDemoContent = {
  action: string;
  hint: string;
  /** {count}에 찌른 횟수가 들어간다. */
  countOne: string;
  countOther: string;
  messages: readonly string[];
};

/** 이름은 앱 app-icon.json의 icons와 같다. */
export type CatPickerContent = {
  groupLabel: string;
  hint: string;
  profileLabel: string;
  names: Record<ProfileCatKey, string>;
};

type SupportedDevice = 'iphone' | 'android' | 'foldable' | 'tablet' | 'mac';

export type HomeMessages = {
  home: {
    hero: {
      release: string;
      titleLead: string;
      titleTail: string;
      description: string;
      note: string;
      screenAlt: string;
      nudgeName: string;
      nudgeText: string;
      stampAction: string;
      stampHint: string;
      stampLabel: string;
    };
    day: {
      titleLineOne: string;
      titleLineTwo: string;
      /** 제목에서 색연필로 동그라미 칠 낱말. 제목 안에 그대로 있어야 한다. */
      circledWord: string;
      morning: DayScene & {
        note: string;
        remindersLink: string;
        weatherLink: string;
        calendarLink: string;
      };
      noon: DayScene & {
        exampleLabel: string;
        examples: readonly AiExample[];
        aiLink: string;
        repeatLink: string;
        memoLink: string;
      };
      afternoon: DayScene & { nudge: NudgeDemoContent; nudgeLink: string; shareLink: string };
      evening: DayScene & { commentsLink: string };
      night: DayScene & { premiumNote: string; reportLink: string };
    };
    invite: {
      title: string;
      description: string;
      friendLabel: string;
      friendWhen: string;
      friendReward: string;
      myLabel: string;
      myWhen: string;
      myReward: string;
      conditionNote: string;
      boardTitle: string;
      boardSummary: string;
      boardHint: string;
      guideLink: string;
    };
    cats: {
      title: string;
      description: string;
      premiumNote: string;
      guideLink: string;
      picker: CatPickerContent;
    };
    devices: {
      title: string;
      note: string;
      screenAlt: string;
      items: Record<SupportedDevice, { name: string; requirement: string }>;
    };
    premium: { title: string; description: string; guideLink: string };
    /** MobileApplication JSON-LD featureList */
    appFeatures: string[];
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
};

export const homeMessages: Localized<HomeMessages> = {
  ko: {
    home: {
      hero: {
        release: '1.19.0 새 기능: 글로 쓰는 날짜와\u00a0검색',
        titleLead: '혼자 하면 미루고,',
        titleTail: '같이 하면 끝내요',
        description:
          '아이두는 친구와 함께 쓰는 할\u00a0일 관리 앱이에요. 말하면 AI가 할\u00a0일을 정리하고 친구는 콕 찔러\u00a0응원해요.',
        note: 'iPhone·iPad·Android, Apple\u00a0실리콘 Mac에서 무료로\u00a0시작해요',
        screenAlt: '오늘 할\u00a0일 목록과 친구들의 고양이 프로필이 보이는 아이두 홈\u00a0화면',
        nudgeName: '두부',
        nudgeText: '콕! 필라테스 같이\u00a0가자',
        stampAction: '발도장 찍기',
        stampHint: '다 하면 도장 쾅!',
        stampLabel: '참 잘했어요',
      },
      day: {
        titleLineOne: '아침부터 밤까지,',
        titleLineTwo: '아이두와 보내는 하루',
        circledWord: '하루',
        morning: {
          time: '오전 8시',
          moment: '하루를 열면서',
          title: '홈 화면에서 바로 확인해요',
          description:
            '앱을 열지 않아도 오늘 할\u00a0일과 진행률이 위젯에 보여요. iOS와 Android에서 쓸 수 있어요. 아침과 저녁에 오늘 할\u00a0일도 알려줘요. 프리미엄에서는 원하는 시간으로 바꿀 수\u00a0있어요.',
          screenAlt:
            '아이폰 홈 화면에 놓인 아이두 위젯 두 개. 오늘 할\u00a0일 3/8과 할\u00a0일 목록이\u00a0보여요',
          note: '오늘은 세 개만 하자',
          remindersLink: '리마인드 알림',
          weatherLink: '날씨 브리핑',
          calendarLink: '할\u00a0일과 달력',
        },
        noon: {
          time: '낮 12시',
          moment: '점심 먹다가',
          title: '말만 하면, 할\u00a0일이 돼요',
          description:
            '길게 말하면 AI가 할\u00a0일 여러 개로 나누고 날짜와 시간, 반복까지 채워요. 적어 둔 메모도 AI가 할\u00a0일로 나눠주고, 추가할 것만 골라\u00a0담아요.',
          screenAlt:
            '말한 내용을 AI가 할\u00a0일 3개로 나누고 날짜·시간·반복을 채운 아이두 할\u00a0일 고르기\u00a0화면',
          exampleLabel: '할\u00a0일로 정리되는 예시',
          examples: [
            {
              input: '내일 오후 3시 치과 예약',
              title: '치과 예약',
              date: '내일',
              time: '오후 3:00',
            },
            {
              input: '매주 월요일 아침 7시 러닝',
              title: '러닝',
              date: '매주 월요일',
              time: '오전 7:00',
            },
          ],
          aiLink: 'AI 할\u00a0일 사용법',
          repeatLink: '반복 할\u00a0일 사용법',
          memoLink: '메모 사용법',
        },
        afternoon: {
          time: '오후 4시',
          moment: '미루고 싶을 때',
          title: '친구가 콕 찌르면, 미루던 일도 시작돼요',
          description:
            '친구가 공개한 할\u00a0일을 보고 콕이나 댓글로 응원해요. 끝내면 응원해 준 친구에게 고마움을 전해요. 보여 줄 할\u00a0일은 하나씩 직접\u00a0골라요.',
          screenAlt:
            '친구의 고양이 프로필과 할\u00a0일 옆에 콕 버튼이 보이는 아이두 친구\u00a0화면',
          nudge: {
            action: '치즈 콕 찌르기',
            hint: '눌러서 콕 찔러 보세요',
            countOne: '{count}번 콕 찔렀어요',
            countOther: '{count}번 콕 찔렀어요',
            messages: [
              '콕! 이제 시작할까?',
              '콕! 물 한 잔 마셨어?',
              '콕! 오늘 하체 운동 잊지\u00a0마',
              '콕! 하나만 더 끝내자',
            ],
          },
          nudgeLink: '콕 찌르기 사용법',
          shareLink: '함께하는 할\u00a0일 사용법',
        },
        evening: {
          time: '저녁 7시',
          moment: '집에 와서',
          title: '댓글이 달리면, 같이 하는 재미가 생겨요',
          description:
            '친구가 공개한 할\u00a0일에 댓글을 남기고, 답글과 멘션으로 이야기를 이어 가요. 마음에 드는 댓글은 톡톡 두 번 눌러 하트를\u00a0남겨요.',
          screenAlt: '댓글을 두 번 눌러 큰 하트가 터지고 좋아요가 남는 아이두 녹화\u00a0화면',
          commentsLink: '댓글 사용법',
        },
        night: {
          time: '밤 10시',
          moment: '자기 전에',
          title: 'AI 주간·월간 리포트',
          description:
            '달성률 변화와 날마다 끝낸 할\u00a0일, 주로 끝낸 시간을 차트로 보고 AI 코치의 한마디를\u00a0받아요.',
          screenAlt:
            '예시 데이터로 달성률 78%와 ‘6%p 올랐어요’, 완료 25/32, 날마다 끝낸 할\u00a0일 막대가 보이는 아이두 AI 리포트\u00a0화면',
          premiumNote: '프리미엄 기능이에요',
          reportLink: 'AI 리포트 자세히 보기',
        },
      },
      invite: {
        title: '친구를 초대하면, 발자국이 찍혀요',
        description:
          '초대 링크로 친구가 가입하면 바로 친구가 돼요. 초대한 친구가 2일 동안 할\u00a0일을 끝내면 내 발자국 판에 발자국이 찍혀요. 친구 한 명에 하나씩이에요.',
        friendLabel: '친구',
        friendWhen: '가입하면 바로',
        friendReward: '프리미엄 7일',
        myLabel: '나',
        myWhen: '친구가 2일 동안 할\u00a0일을 끝내면',
        myReward: '프리미엄 7일 + 친구 1명 더',
        conditionNote:
          '친구가 가입하고 14일 안에 2일 동안 할\u00a0일을 끝내면 발자국이 찍혀요. 하루에 여러 개를 끝내도 1일로 세요. 보상 프리미엄은 30일마다 최대 30일, 모두 합쳐 90일까지예요.',
        boardTitle: '발자국 판',
        boardSummary: '12칸 중 5칸에 발자국이 찍혔어요',
        boardHint: '12칸을 다 채우면 새 판이 열려요',
        guideLink: '친구 초대 자세히 보기',
      },
      cats: {
        title: '귀여운 고양이 9마리와 함께해요',
        description:
          '누구나 마음에 드는 고양이를 골라 내\u00a0프로필로 쓸 수 있어요. 친구들에게도 그\u00a0고양이로\u00a0보여요.',
        premiumNote: '프리미엄이면 홈\u00a0화면의 앱\u00a0아이콘도 고양이로 바꿀 수\u00a0있어요.',
        guideLink: '화면 꾸미기 사용법',
        picker: {
          groupLabel: '프로필 고양이 고르기',
          hint: '한 마리 골라 보세요',
          profileLabel: '내 프로필',
          names: {
            default: '기본',
            scottish_fold: '스코티시폴드',
            orange_tabby: '치즈 태비',
            black_cat: '검은 고양이',
            white_cat: '하얀 고양이',
            siamese: '샴',
            russian_blue: '러시안 블루',
            cream_cat: '크림 고양이',
            tuxedo_cat: '턱시도 고양이',
          },
        },
      },
      devices: {
        title: '폰부터 Mac까지, 어디서든 아이두',
        note: 'Mac에서는 iPad용 앱이 창으로 열려요. 앱과 웹사이트는 한국어와 영어를\u00a0지원해요.',
        screenAlt:
          '펼친 iPhone\u00a0Duo에서 왼쪽엔 할\u00a0일 목록, 오른쪽엔 할\u00a0일 상세가 함께 보이는 아이두\u00a0화면',
        items: {
          iphone: { name: 'iPhone', requirement: 'iOS\u00a016.4\u00a0이상' },
          android: { name: 'Android 폰', requirement: 'Android\u00a07.0\u00a0이상' },
          foldable: {
            name: 'iPhone\u00a0Duo·폴더블',
            requirement: 'iOS\u00a016.4 · Android\u00a07.0\u00a0이상',
          },
          tablet: {
            name: 'iPad·태블릿',
            requirement: 'iPadOS\u00a016.4 · Android\u00a07.0\u00a0이상',
          },
          mac: { name: 'Mac', requirement: 'macOS\u00a012\u00a0이상 · Apple\u00a0M1\u00a0이상' },
        },
      },
      premium: {
        title: '프리미엄이면 더 넉넉하게',
        description:
          '기본 기능은 무료예요. 프리미엄에서는 이런 혜택이 더해져요. 구독 가격과 자세한 조건은 앱에서 확인할 수\u00a0있어요.',
        guideLink: '무료와 프리미엄 비교하기',
      },
      appFeatures: [
        '글로 쓰면 날짜·시간·반복이 채워지는 할\u00a0일 작성과 하위 할\u00a0일',
        '지난 할\u00a0일과 완료한 할\u00a0일까지 찾는 할\u00a0일\u00a0검색',
        '말하면 AI가 할\u00a0일 여러 개로 나누고 날짜·시간·반복을 채우는 말로 할\u00a0일\u00a0만들기',
        '회의·수업 녹음을 AI가 요약하고 할\u00a0일을 찾아 주는 말로\u00a0메모하기',
        '친구와 할\u00a0일을 나누고 콕과 댓글로 응원하기',
        '친구 초대와 12칸 발자국 판',
        'iOS·Android 홈 화면 위젯',
        'iPhone\u00a0Duo·폴더블·iPad 두 칸 화면',
        'AI 주간·월간 리포트와 반복 제안',
        '기기 캘린더 일정을 할\u00a0일로 가져오기',
        '리마인드 알림',
      ],
    },
    faq: {
      title: '궁금한 점이 있나요?',
      items: [
        {
          question: '친구와 어떻게 함께하나요?',
          answer:
            '이름이나 해시태그로 친구를 연결하고 공개한 할\u00a0일을 서로 살펴봐요. 콕 찌르기와 댓글로 응원하고, 할\u00a0일을 마치면 응원해 준 친구에게 고마움을\u00a0전해요.',
        },
        {
          question: '아이두는 무료로 사용할 수 있나요?',
          answer:
            '네, 무료로 시작할 수 있어요. 기본 할\u00a0일 관리와 캘린더, 친구 기능을 이용하고, AI 정리 등 일부 기능은 사용 한도가 있어요. 프리미엄에서는 AI 리포트와 반복 제안, 고양이 아이콘 변경과 더 넉넉한 사용 범위를 제공해요. 구독 가격과 상세 조건은 앱에서 확인할 수\u00a0있어요.',
        },
        {
          question: '날짜를 글로 쓰면 자동으로 입력되나요?',
          answer:
            '네. 할\u00a0일 제목에 ‘내일 오후 3시 치과 예약’이나 ‘매주 월요일 분리수거’처럼 쓰면 날짜와 시간, 반복이 채워져요. AI를 쓰지 않는 무료 기능이라 사용 횟수가 줄지\u00a0않아요.',
        },
        {
          question: 'AI가 메모와 음성을 어떻게 정리해주나요?',
          answer:
            '할\u00a0일 추가 시트의 마이크를 누르고 길게 말하면, AI가 할\u00a0일 여러 개로 나누고 날짜·시간·반복까지 채워요. 적어 둔 메모는 ‘AI로 할\u00a0일 나누기’로 나눌 수 있어요. 추가하기 전에 하나씩 확인하고 고칠 수 있고, 회의나 수업은 말로 메모하기로 녹음하면 요약과 할\u00a0일을 찾아\u00a0줘요.',
        },
        {
          question: '매일 반복되는 할\u00a0일도 만들 수 있나요?',
          answer:
            '네. 매일·주중·주말·격주·매월이나 원하는 요일을 골라 반복 할\u00a0일을 만들 수 있어요. 시작일과 종료일을 정하고 주간·월간 캘린더에서 일정을 확인해요. AI 반복 제안은 프리미엄\u00a0기능이에요.',
        },
        {
          question: '친구 없이 혼자 사용해도 괜찮나요?',
          answer:
            '물론이에요. 혼자서도 메모, 할\u00a0일, 캘린더로 하루를 정리할 수 있어요. 함께하고 싶을 때 친구를 찾아 콕 찌르기와 댓글로 응원해\u00a0보세요.',
        },
        {
          question: '모든 할\u00a0일이 친구에게 보이나요?',
          answer:
            '할\u00a0일마다 공개 범위를 선택할 수 있어요. 친구는 공개한 할\u00a0일을 볼 수 있고, 비공개로 설정한 할\u00a0일은 공유되지 않아요. 생성하거나 수정할 때 공개 설정을 확인해\u00a0주세요.',
        },
        {
          question: '어떤 기기에서 쓸 수 있나요?',
          answer:
            'iPhone과 iPad(iOS·iPadOS\u00a016.4 이상)는 App\u00a0Store에서, Android 폰과 태블릿(Android\u00a07.0 이상)은 Google\u00a0Play에서 받을 수 있어요. Apple\u00a0M1 이상 칩을 쓰는 Mac(macOS\u00a012 이상)에서도 App\u00a0Store로 설치하면 iPad용 앱이 창으로 열려요. iPhone\u00a0Duo나 폴더블 폰을 펼치거나 태블릿에서 쓰면 목록과 상세를 나란히 볼 수 있고, 홈 화면 위젯은 iOS와 Android에서 쓸 수 있어요. 앱과 이 웹사이트는 한국어와 영어를\u00a0지원해요.',
        },
        {
          question: '친구를 초대하면 어떤 보상을 받나요?',
          answer:
            '가입한 지 7일 안의 친구가 초대를 수락하면 친구는 바로 프리미엄 7일을 받아요. 나는 친구가 가입하고 14일 안에 2일 동안 할\u00a0일을 끝내면(하루에 여러 개를 끝내도 1일로 세요) 프리미엄 7일을 받고, 친구를 1명 더 추가할 수 있어요. 보상은 앱 안에서만 쓰는 프리미엄이라 현금으로 바꿀 수 없어요. 초대해서 내가 받는 프리미엄은 30일 동안 최대 30일, 전체 최대 90일까지예요. 자세한 조건은 이용약관 제13조의2에\u00a0있어요.',
        },
        {
          question: '계정을 삭제하려면 어떻게 하나요?',
          answer:
            '앱의 마이 탭 가장 아래 탈퇴하기에서 바로 삭제할 수 있어요. 앱을 쓸 수 없다면 계정 삭제 요청 안내 페이지를 보고 이메일로 요청해 주세요. 구독은 계정을 지워도 자동으로 해지되지 않으니 스토어에서 먼저 해지해\u00a0주세요.',
        },
      ],
    },
  },
  en: {
    home: {
      hero: {
        release: 'New in 1.19.0: Typed dates and\u00a0search',
        titleLead: 'Put it off alone.',
        titleTail: 'Get it done together.',
        description:
          'Aido is a to-do list app for friends. Say what you need to do and AI makes your list. Share a task and friends can nudge you\u00a0along.',
        note: 'Start free on iPhone, iPad, Android and Macs with Apple\u00a0silicon',
        screenAlt: "Aido home screen with today's to-dos and friends' cat profiles",
        nudgeName: 'Dubu',
        nudgeText: 'Nudge! Pilates tonight?',
        stampAction: 'Stamp it done',
        stampHint: 'Done? Stamp it!',
        stampLabel: 'Well done',
      },
      day: {
        titleLineOne: 'A day with Aido,',
        titleLineTwo: 'from morning to night',
        circledWord: 'day',
        morning: {
          time: '8 AM',
          moment: 'Starting the day',
          title: 'Check in from your home screen',
          description:
            "See today's to-dos and progress in a widget without opening the app, on iOS and Android. Reminders bring you today's list in the morning and evening, and with Premium you pick the\u00a0time.",
          screenAlt:
            'Two Aido widgets on an iPhone home screen showing 3 of 8\u00a0to-dos done and a to-do\u00a0list',
          note: 'Just three things today',
          remindersLink: 'Reminders',
          weatherLink: 'Weather briefing',
          calendarLink: 'To-dos and calendar',
        },
        noon: {
          time: 'Noon',
          moment: 'Over lunch',
          title: 'Just say it. It’s a to-do.',
          description:
            'Talk as long as you like, and AI splits it into to-dos with the date, time and repeat filled in. It can split a note you wrote, too, and you add only what you\u00a0pick.',
          screenAlt: 'Aido add-to-do screen showing how to add a to-do by\u00a0voice',
          exampleLabel: 'Examples of organized to-dos',
          examples: [
            {
              input: 'Dentist tomorrow at 3pm',
              title: 'Dentist',
              date: 'Tomorrow',
              time: '3:00 PM',
            },
            {
              input: 'Run every Monday at 7am',
              title: 'Run',
              date: 'Every Monday',
              time: '7:00 AM',
            },
          ],
          aiLink: 'How AI to-dos work',
          repeatLink: 'How recurring to-dos work',
          memoLink: 'How notes work',
        },
        afternoon: {
          time: '4 PM',
          moment: 'Putting it off',
          title: 'A nudge from a friend gets you going',
          description:
            'See the to-dos friends share and cheer them on with a nudge or a comment. When you finish, thank the friends who cheered you on. You pick which to-dos to\u00a0show.',
          screenAlt:
            "Aido friends screen with cat profiles and a nudge button next to a friend's\u00a0to-dos",
          nudge: {
            action: 'Nudge Cheese',
            hint: 'Tap to nudge',
            countOne: '{count} nudge sent',
            countOther: '{count} nudges sent',
            messages: [
              'Nudge! Ready to start?',
              'Nudge! Had some water?',
              'Nudge! Leg day today',
              'Nudge! Just one more',
            ],
          },
          nudgeLink: 'How nudges work',
          shareLink: 'How shared to-dos work',
        },
        evening: {
          time: '7 PM',
          moment: 'Back home',
          title: 'Comments make doing it together more\u00a0fun',
          description:
            'Comment on the to-dos friends share, then keep the chat going with replies and @mentions. Double-tap a comment you love to leave a\u00a0heart.',
          screenAlt:
            'Recording of Aido where double-tapping a comment pops a big heart and adds a\u00a0like',
          commentsLink: 'How comments work',
        },
        night: {
          time: '10 PM',
          moment: 'Before bed',
          title: 'AI weekly and monthly reports',
          description:
            'Chart your completion change, what you finished each day and when you usually finish, plus a note from your AI\u00a0coach.',
          screenAlt:
            'Aido AI report with sample data showing 78% completion, “Up 6 pts,” 25 of 32 done and bars for each\u00a0day',
          premiumNote: 'A Premium feature',
          reportLink: 'More about AI reports',
        },
      },
      invite: {
        title: 'Invite a friend, collect paw prints',
        description:
          "When a friend joins from your invite link, you're friends right away. Once they complete to-dos on 2 days, a paw print lands on your board. You get one per friend.",
        friendLabel: 'Your friend',
        friendWhen: 'Right when they join',
        friendReward: '7 days of Premium',
        myLabel: 'You',
        myWhen: 'Once they complete to-dos on 2\u00a0days',
        myReward: '7\u00a0days of Premium + 1\u00a0more friend',
        conditionNote:
          'You get a paw print when your friend completes to-dos on 2\u00a0days within 14\u00a0days of joining. Several to-dos on the same day count as 1\u00a0day. You can earn up to 30\u00a0days of reward Premium every 30\u00a0days, and up to 90\u00a0days in\u00a0total.',
        boardTitle: 'Paw print board',
        boardSummary: '5 of 12 paw prints added',
        boardHint: 'Fill all 12 and a new board opens',
        guideLink: 'How friend invites work',
      },
      cats: {
        title: 'Nine cute cats to keep you company',
        description:
          'Anyone can pick a cat for their profile. Your friends will see you as that\u00a0cat,\u00a0too.',
        premiumNote: 'With Premium, your home screen app\u00a0icon can be a\u00a0cat,\u00a0too.',
        guideLink: 'How to customize Aido',
        picker: {
          groupLabel: 'Pick your profile cat',
          hint: 'Pick your cat',
          profileLabel: 'My profile',
          names: {
            default: 'Default',
            scottish_fold: 'Scottish Fold',
            orange_tabby: 'Orange\u00a0Tabby',
            black_cat: 'Black Cat',
            white_cat: 'White Cat',
            siamese: 'Siamese',
            russian_blue: 'Russian Blue',
            cream_cat: 'Cream Cat',
            tuxedo_cat: 'Tuxedo Cat',
          },
        },
      },
      devices: {
        title: 'From phone to Mac, Aido comes along',
        note: 'On Mac, the iPad app opens in a window. The app and this website support English and\u00a0Korean.',
        screenAlt:
          'Aido on an unfolded iPhone\u00a0Duo with the to-do list on the left and details on the\u00a0right',
        items: {
          iphone: { name: 'iPhone', requirement: 'iOS\u00a016.4\u00a0or\u00a0later' },
          android: { name: 'Android phone', requirement: 'Android\u00a07.0\u00a0or\u00a0later' },
          foldable: {
            name: 'iPhone\u00a0Duo & foldables',
            requirement: 'iOS\u00a016.4 · Android\u00a07.0\u00a0or\u00a0later',
          },
          tablet: {
            name: 'iPad & tablets',
            requirement: 'iPadOS\u00a016.4 · Android\u00a07.0\u00a0or\u00a0later',
          },
          mac: {
            name: 'Mac',
            requirement: 'macOS\u00a012\u00a0or\u00a0later · Apple\u00a0M1\u00a0or\u00a0later',
          },
        },
      },
      premium: {
        title: 'More room with Premium',
        description:
          'The basics are free. Premium adds these. Check the app for current prices and\u00a0details.',
        guideLink: 'Compare Free and Premium',
      },
      appFeatures: [
        'To-dos that fill in the date, time and repeat as you type, with\u00a0subtasks',
        'Search across upcoming, past and completed\u00a0to-dos',
        'Speak to add: AI splits what you say into to-dos with the date, time and repeat filled\u00a0in',
        'Voice notes: AI sums up meetings and classes and finds\u00a0to-dos',
        'Share to-dos with friends and cheer them on with nudges and comments',
        'Friend invites with a 12-cell paw print\u00a0board',
        'Home screen widgets on iOS and Android',
        'Two-pane view on iPhone\u00a0Duo, foldables and\u00a0iPad',
        'AI weekly and monthly reports and repeat suggestions',
        'Import device calendar events as to-dos',
        'Reminders',
      ],
    },
    faq: {
      title: 'A few things you might be wondering',
      items: [
        {
          question: 'How do I use Aido with friends?',
          answer:
            'Find friends by name or hashtag and see the to-dos they choose to share. Send a nudge or leave a comment to cheer them on. When you finish a to-do, thank the friends who encouraged\u00a0you.',
        },
        {
          question: 'Can I use Aido for free?',
          answer:
            'Yes, you can start for free with task management, calendars, and friend features. Some features, including AI task planning, have usage limits. Premium adds AI reports, recurring suggestions, custom cat icons, and higher limits. Check the app for current subscription prices and\u00a0details.',
        },
        {
          question: 'Can I type dates in plain\u00a0English?',
          answer:
            'Yes. Write “Dentist tomorrow at 3pm” or “Laundry every Monday” as the title and the date, time and repeat fill in. It’s free and doesn’t count toward your AI\u00a0limit.',
        },
        {
          question: 'How does AI work with notes and voice\u00a0input?',
          answer:
            'Tap the mic on the add sheet and talk as long as you like. AI splits it into several to-dos and fills in dates, times and repeats. Use Split into to-dos with AI for notes you wrote. You check and edit each one before adding, and Voice notes sum up meetings and classes and find\u00a0to-dos.',
        },
        {
          question: 'Can I create recurring tasks?',
          answer:
            'Yes. Choose daily, weekdays, weekends, every 2 weeks, monthly or specific days, then set a start and end date. See your plans in weekly and monthly calendars. AI recurring suggestions are a Premium\u00a0feature.',
        },
        {
          question: 'Can I use Aido without friends?',
          answer:
            'Absolutely. You can plan on your own with notes, tasks, and calendars. When you want some company, find a friend and encourage each other with nudges and comments.',
        },
        {
          question: 'Can friends see all my tasks?',
          answer:
            'You choose the visibility of each task. Friends can see tasks you make public; private tasks are not shared. Check the visibility setting when creating or editing a\u00a0task.',
        },
        {
          question: 'Which devices can I use Aido on?',
          answer:
            'Get it on iPhone and iPad (iOS and iPadOS\u00a016.4 or later) from the App\u00a0Store, and on Android phones and tablets (Android\u00a07.0 or later) from Google\u00a0Play. On a Mac with Apple\u00a0M1 or later (macOS\u00a012 or later), you can install it from the App\u00a0Store and the iPad app opens in a window. Unfold an iPhone\u00a0Duo or foldable phone, or use a tablet, to see lists and details side by side. Home screen widgets work on iOS and Android, and both the app and this website support English and\u00a0Korean.',
        },
        {
          question: 'What do I get for inviting friends?',
          answer:
            'When a friend who joined within the last 7\u00a0days accepts your invite, they get 7\u00a0days of Premium right away. You get 7\u00a0days of Premium and can add 1\u00a0more friend once they complete to-dos on 2\u00a0days within 14\u00a0days of joining (several on the same day count as 1\u00a0day). Rewards are in-app Premium only and have no cash value. You can earn up to 30\u00a0days of Premium every 30\u00a0days, and up to 90\u00a0days in total. See Article 13-2 of the Terms of Service for\u00a0details.',
        },
        {
          question: 'How do I delete my account?',
          answer:
            "Open the Me tab in the app and tap Delete Account at the bottom. If you can't use the app, follow the account deletion page to request it by email. Deleting your account doesn't cancel your subscription, so cancel it in the store\u00a0first.",
        },
      ],
    },
  },
};
