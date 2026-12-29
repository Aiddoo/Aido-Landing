import type { ProfileCatKey } from '@/lib/profile-cats';

import type { Localized } from '../config';

/** 하루의 한 장면. time은 시각, moment는 그때의 상황이다. */
export type DaySceneContent = {
  time: string;
  moment: string;
  title: string;
  description: string;
  screenAlt: string;
};

export type AiExample = {
  input: string;
  title: string;
  /** AI가 채운 날짜·시간·반복 */
  schedule: readonly string[];
  subTodos: readonly string[];
};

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

type CalendarView = { label: string; screenAlt: string };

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
      morning: DaySceneContent & {
        note: string;
        widgetsLink: string;
        remindersLink: string;
        weatherLink: string;
      };
      noon: DaySceneContent & {
        /** 말한 내용을 나눈 화면. screenAlt는 말하는 중인 화면이다. */
        splitAlt: string;
        exampleTitle: string;
        exampleLabel: string;
        examples: readonly AiExample[];
        aiLink: string;
        repeatLink: string;
        recordingLink: string;
      };
      afternoon: DaySceneContent & {
        nudge: NudgeDemoContent;
        nudgeLink: string;
        shareLink: string;
      };
      evening: DaySceneContent & { commentsLink: string };
      night: DaySceneContent & { premiumNote: string; reportLink: string };
    };
    calendar: {
      title: string;
      description: string;
      views: { week: CalendarView; year: CalendarView };
      guideLink: string;
      releaseLink: string;
    };
    devices: {
      title: string;
      description: string;
      tabletAlt: string;
      foldableAlt: string;
      listLabel: string;
      note: string;
      items: Record<SupportedDevice, { name: string; requirement: string }>;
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
    premium: { title: string; description: string; guideLink: string };
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
};

export const aiDataUse: Localized<string> = {
  ko: 'AI 기능에 동의했을 때만 입력하거나 말한 글을 Anthropic·Google·OpenAI로 보내 처리해요. 음성을 글자로 바꿀 때는 Apple이나 Google의 음성 인식을 쓸 수 있어요. 녹음 파일은 아이두 서버로 보내지 않아요. 동의는 앱에서 언제든 철회할 수\u00a0있어요.',
  en: 'Only if you agree to AI features, the text you type or say is sent to Anthropic, Google and OpenAI for processing. Apple or Google speech recognition may turn your voice into text. Recordings are never sent to Aido’s servers, and you can withdraw consent in the app\u00a0anytime.',
};

export const homeMessages: Localized<HomeMessages> = {
  ko: {
    home: {
      hero: {
        release: '2.0.0 새 기능: 고양이에게 말하기와 실타래\u00a0달력',
        titleLead: '혼자 하면 미루고,',
        titleTail: '같이 하면 끝내요',
        description:
          '아이두는 말로 적고 친구와 끝내는 AI 할\u00a0일 앱이에요. 끝낸 날은 달력에 실타래로\u00a0감겨요.',
        note: 'iPhone·iPad·Android, Apple\u00a0실리콘 Mac에서 무료로\u00a0시작해요',
        screenAlt:
          '남은 할\u00a0일 6개와 색실이 감긴 주간 달력, 할\u00a0일 목록, 마이크가 달린 고양이가 보이는 아이두 홈\u00a0화면',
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
          title: '앱을 안 열어도 오늘이 보여요',
          description:
            '홈 화면에 오늘 할\u00a0일, 달력, 올해 위젯을 둬요. iPhone은 잠금 화면에서도 오늘 할\u00a0일과 달력이\u00a0보여요.',
          screenAlt:
            '아이두 위젯 세 개. 12월 달력과 남은 할\u00a0일 6개의 목록, 올해 다 한 날 213일이\u00a0보여요',
          note: '하나씩 하자',
          widgetsLink: '위젯 살펴보기',
          remindersLink: '알림',
          weatherLink: '날씨',
        },
        noon: {
          time: '낮 12시',
          moment: '점심 먹다가',
          title: '말만 하면, 할\u00a0일이 돼요',
          description:
            '고양이를 누르고 떠오르는 대로 말하세요. AI가 하나씩 나누고 날짜와 카테고리까지\u00a0채워요.',
          screenAlt:
            '고양이를 누르고 ‘내일 3시에 치과 가고 우유 사고 매주 월수금 운동’이라고 말하는 아이두\u00a0화면',
          splitAlt:
            '방금 한 말이 치과 가기, 우유 사기, 운동하기로 나뉘고 날짜와 반복이 채워진 아이두\u00a0화면',
          exampleTitle: '이렇게 말해 보세요',
          exampleLabel: '할\u00a0일로 정리되는 예시',
          examples: [
            {
              input: '월수금 아침 일곱 시에 달리기',
              title: '달리기',
              schedule: ['매주 월·수·금', '오전 7:00'],
              subTodos: [],
            },
            {
              input: '토요일 캠핑 준비, 텐트랑 랜턴 챙기기',
              title: '캠핑 준비',
              schedule: ['토요일'],
              subTodos: ['텐트 챙기기', '랜턴 챙기기'],
            },
          ],
          aiLink: '말로 적는 법',
          repeatLink: '반복',
          recordingLink: '긴 이야기는 녹음으로',
        },
        afternoon: {
          time: '오후 4시',
          moment: '미루고 싶을 때',
          title: '미루면, 친구가 콕 찔러요',
          description:
            '친구가 공개한 할\u00a0일 옆 발바닥을 누르면 콕! 응원이 가요. 내 할\u00a0일은 보여 주고 싶은 것만\u00a0보여요.',
          screenAlt:
            '친구 서연의 오늘 할\u00a0일과 콕을 보내는 발바닥 버튼이 보이는 아이두 친구\u00a0화면',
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
          nudgeLink: '콕 찌르기',
          shareLink: '친구와 함께 쓰는 법',
        },
        evening: {
          time: '저녁 7시',
          moment: '집에 와서',
          title: '할\u00a0일 밑에서 수다가 이어져요',
          description: '댓글을 달고, 답글로 이어 가고, 마음에 들면 하트를\u00a0눌러요.',
          screenAlt:
            '제주 여행 준비 할\u00a0일에 친구들이 남긴 댓글과 하트가 보이는 아이두 할\u00a0일 상세\u00a0화면',
          commentsLink: '댓글과 하트',
        },
        night: {
          time: '밤 10시',
          moment: '자기 전에',
          title: '한 주를 AI가 돌아봐요',
          description:
            '얼마나 끝냈는지, 언제 잘 끝내는지 보여 주고 다음 주에 해 볼 것을 하나\u00a0알려줘요.',
          screenAlt:
            '달성률 87%, 완료 13/15와 날마다 끝낸 할\u00a0일 막대, 다음 주에 해 볼 것이 보이는 아이두 AI 리포트\u00a0화면',
          premiumNote: '첫 주간 리포트는 무료, 그다음은 프리미엄이에요',
          reportLink: 'AI 리포트',
        },
      },
      calendar: {
        title: '끝낸 날마다 실타래가 감겨요',
        description:
          '할\u00a0일을 끝내면 그날에 카테고리 색 실이 감겨요. 한\u00a0주도, 한\u00a0해도 한눈에\u00a0들어와요.',
        views: {
          week: {
            label: '한 주',
            screenAlt: '날짜마다 카테고리 색 실이 감긴 아이두 주간\u00a0달력',
          },
          year: {
            label: '한 해',
            screenAlt: '열두 달에 다 한 날이 색으로 칠해진 아이두 연간\u00a0달력',
          },
        },
        guideLink: '달력 살펴보기',
        releaseLink: '2.0.0에서 달라진 것 모두 보기',
      },
      devices: {
        title: '펼치면 두 칸으로 봐요',
        description:
          'iPad와 펼친 iPhone\u00a0Duo에서는 목록 옆에 상세와 댓글이 나란히\u00a0열려요.',
        tabletAlt:
          '가로로 놓은 iPad에서 왼쪽엔 할\u00a0일 목록, 오른쪽엔 하위 할\u00a0일과 댓글이 보이는 아이두\u00a0화면',
        foldableAlt:
          '펼친 iPhone\u00a0Duo에서 왼쪽엔 주간 달력과 할\u00a0일, 오른쪽엔 할\u00a0일 상세가 보이는 아이두\u00a0화면',
        listLabel: '쓸 수 있는 기기',
        note: 'Mac에서는 iPad용 앱이 창으로 열려요. 앱은 한국어와 영어로 쓸 수\u00a0있어요.',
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
      invite: {
        title: '친구를 초대하면, 발자국이 찍혀요',
        description:
          '초대 링크로 가입하면 바로 친구가 돼요. 그 친구가 2일 동안 할\u00a0일을 끝내면 내 판에 발자국이 하나\u00a0찍혀요.',
        friendLabel: '친구',
        friendWhen: '가입하면 바로',
        friendReward: '프리미엄 7일',
        myLabel: '나',
        myWhen: '친구가 2일 동안 할\u00a0일을 끝내면',
        myReward: '프리미엄 7일 + 친구 1명 더',
        conditionNote:
          '친구가 가입하고 14일 안에 끝낸 날만 세고, 하루에 여러 개를 끝내도 1일이에요. 보상은 30일마다 최대 30일, 모두 합쳐 90일까지예요.',
        boardTitle: '발자국 판',
        boardSummary: '{capacity}칸 중 {stamped}칸에 발자국이 찍혔어요',
        boardHint: '12칸을 다 채우면 새 판이 열려요',
        guideLink: '친구 초대 자세히 보기',
      },
      cats: {
        title: '고양이 아홉 마리가 기다려요',
        description:
          '마음에 드는 고양이를 내\u00a0프로필로 골라요. 꾸준히 하면 같은 고양이들이 배지로도\u00a0모여요.',
        premiumNote: '프리미엄이면 앱\u00a0아이콘도 고양이로 바꿀 수\u00a0있어요.',
        guideLink: '화면 꾸미기',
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
      premium: {
        title: '무료로 충분히, 프리미엄은 넉넉히',
        description: '기본 기능은 무료예요. 구독 가격은 앱에서 볼 수\u00a0있어요.',
        guideLink: '전체 비교 보기',
      },
    },
    faq: {
      title: '궁금한 점이 있나요?',
      items: [
        {
          question: '아이두는 무료예요?',
          answer:
            '네, 기본 기능은 무료예요. 할\u00a0일과 달력, 반복, 위젯, 댓글을 무료로 쓰고 친구는 5명까지 사귈 수 있어요. AI로 할\u00a0일 만들기는 한 달 10번, 녹음 정리는 한 달 3번까지 무료예요. 프리미엄에서는 횟수가 넉넉해지고 AI 리포트와 반복 제안을 받아요. 가격은 앱에서 볼 수\u00a0있어요.',
        },
        {
          question: '말로 할\u00a0일을 어떻게 추가해요?',
          answer:
            '할\u00a0일 화면 오른쪽 아래의 고양이를 누르고 말하면 돼요. 여러 개를 한 번에 말해도 AI가 하나씩 나누고 날짜와 시간, 반복, 카테고리를 채워요. 추가하기 전에 고치거나 뺄 수 있어요. 할\u00a0일이 몇 개든 말하기 한 번에 AI 1번을\u00a0써요.',
        },
        {
          question: '회의나 수업을 녹음해서 정리할 수 있어요?',
          answer:
            '네, 고양이를 길게 누르면 녹음이 시작돼요. 끝나면 요약과 핵심, 할\u00a0일, 전체 글로 정리하고, 화면을 닫아도 다 되면 알려드려요. 무료는 한 달 3번, 한 번에 3분까지이고 프리미엄은 한 번에 30분까지\u00a0녹음해요.',
        },
        {
          question: '말하지 않고 글로 써도 날짜가 채워져요?',
          answer:
            '네, 제목에 ‘내일 오후 3시 치과 예약’이나 ‘매주 월요일 분리수거’처럼 쓰면 날짜와 시간, 반복이 채워져요. 글로 쓸 때는 AI 횟수가 줄지\u00a0않아요.',
        },
        {
          question: '위젯은 어떤 게 있어요?',
          answer:
            '오늘 할\u00a0일, 달력, 올해 세 가지예요. iPhone에서는 오늘 할\u00a0일과 달력을 잠금 화면에도 둘 수 있어요. Android에서 2.0.0으로 업데이트하면 쓰던 위젯이 사라지니 홈 화면에 다시 추가해\u00a0주세요.',
        },
        {
          question: '메모 탭이 없어졌는데, 쓰던 메모는 어디 있어요?',
          answer:
            '메모는 지워지지 않고 그대로 있어요. 마이의 ‘메모 내보내기’를 누르면 글로 꺼내 다른 앱에 옮길 수 있어요. 메모 탭은 2.0.0에서\u00a0없어졌어요.',
        },
        {
          question: '내 할\u00a0일이 친구에게 다 보여요?',
          answer:
            '아니요, ‘공개’로 둔 할\u00a0일만 친구에게 보여요. 새로 적는 할\u00a0일은 공개로 시작하니, 혼자만 볼 일은 저장하기 전에 공개를 꺼\u00a0주세요.',
        },
        {
          question: '커플이나 친구가 목록 하나를 같이 쓸 수 있어요?',
          answer:
            '아니요, 목록은 각자 따로 써요. 대신 서로 공개한 할\u00a0일을 보고 댓글을 달거나 콕 찔러 응원해요. 여행을 준비한다면 한 사람은 숙소를, 한 사람은 기차표를 맡아 서로 볼 수 있게 두면\u00a0돼요.',
        },
        {
          question: '친구 없이 혼자 써도 괜찮아요?',
          answer:
            '네, 혼자서도 모든 할\u00a0일 기능을 쓸 수 있어요. 친구는 나중에 언제든 추가하면\u00a0돼요.',
        },
        {
          question: '어떤 기기에서 쓸 수 있어요?',
          answer:
            'iPhone과 iPad, Android 폰과 태블릿, Apple 실리콘 Mac에서 쓸 수 있어요. iOS·iPadOS\u00a016.4, Android\u00a07.0, macOS\u00a012 이상이 필요해요. Mac에서는 App\u00a0Store에서 받은 iPad용 앱이 창으로 열려요. iPad와 펼친 iPhone\u00a0Duo에서는 목록과 상세가 나란히\u00a0보여요.',
        },
        {
          question: '쓰던 캘린더 일정도 가져올 수 있어요?',
          answer:
            '네, 기기 캘린더에서 고른 일정을 할\u00a0일로 복사해요. 무료는 30일 뒤, 프리미엄은 365일 뒤 일정까지 가져와요. 가져온 뒤에 원래 일정을 바꿔도 아이두에는 자동으로 반영되지\u00a0않아요.',
        },
        {
          question: '내가 말한 내용은 어디로 보내져요?',
          answer: aiDataUse.ko,
        },
        {
          question: '친구를 초대하면 뭘 받아요?',
          answer:
            '친구도 나도 프리미엄 7일을 받아요. 친구는 가입한 지 7일 안에 초대를 수락하면 바로 받아요. 나는 그 친구가 가입하고 14일 안에 2일 동안 할\u00a0일을 끝내면 받고, 친구도 1명 더 추가할 수 있어요. 내가 받는 보상은 30일 동안 최대 30일, 모두 합쳐 90일까지이고 현금으로 바꿀 수 없어요. 자세한 조건은 이용약관 제13조의2에\u00a0있어요.',
        },
        {
          question: '계정은 어떻게 삭제해요?',
          answer:
            '앱의 마이 탭 가장 아래 ‘탈퇴하기’에서 바로 삭제할 수 있어요. 앱을 쓸 수 없다면 계정 삭제 안내 페이지를 보고 이메일로 요청해 주세요. 계정을 지워도 구독은 해지되지 않으니 스토어에서 먼저 해지해\u00a0주세요.',
        },
      ],
    },
  },
  en: {
    home: {
      hero: {
        release: 'New in 2.0.0: Voice & yarn calendar',
        titleLead: 'Put it off alone.',
        titleTail: 'Get it done together.',
        description:
          'Aido is an AI to-do list app. Say it to add it, finish it with friends, and watch your days wind into\u00a0yarn.',
        note: 'Start free on iPhone, iPad, Android and Macs with Apple\u00a0silicon',
        screenAlt:
          'Aido home screen with 6 to-dos left, a weekly calendar wound with colored yarn, a to-do list and a cat with a\u00a0microphone',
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
          title: 'See today without opening the\u00a0app',
          description:
            'Put Today, Calendar and This year widgets on your home screen. On iPhone, Today and Calendar fit on the Lock Screen\u00a0too.',
          screenAlt:
            'Three Aido widgets showing a December calendar, a list with 6 to-dos left and 213 days cleared this\u00a0year',
          note: 'One at a time',
          widgetsLink: 'Explore widgets',
          remindersLink: 'Reminders',
          weatherLink: 'Weather',
        },
        noon: {
          time: 'Noon',
          moment: 'Over lunch',
          title: 'Just say it. It’s a\u00a0to-do.',
          description:
            'Tap the cat and say whatever comes to mind. AI splits it up and fills in dates and\u00a0categories.',
          screenAlt:
            'Aido listening to “dentist tomorrow at 3 buy milk and work out every Monday Wednesday and\u00a0Friday”',
          splitAlt:
            'Aido after listening, with Dentist, Buy milk and Work out as separate to-dos with dates and a repeat filled\u00a0in',
          exampleTitle: 'Try saying',
          exampleLabel: 'Examples of organized to-dos',
          examples: [
            {
              input: 'Run at seven every Monday and Friday',
              title: 'Run',
              schedule: ['Weekly on Mon, Fri', '7:00 AM'],
              subTodos: [],
            },
            {
              input: 'Pack for camping on Saturday, tent and lantern',
              title: 'Pack for camping',
              schedule: ['Saturday'],
              subTodos: ['Tent', 'Lantern'],
            },
          ],
          aiLink: 'How talking works',
          repeatLink: 'Repeats',
          recordingLink: 'Record a long one',
        },
        afternoon: {
          time: '4 PM',
          moment: 'Putting it off',
          title: 'Stalling? A friend gives you a\u00a0nudge',
          description:
            'Tap the paw next to a to-do your friend shares to cheer them on. Friends only see the to-dos you\u00a0share.',
          screenAlt:
            'Aido showing Mia’s to-dos for today with paw buttons for sending a\u00a0nudge',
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
          nudgeLink: 'Nudges',
          shareLink: 'Using Aido with friends',
        },
        evening: {
          time: '7 PM',
          moment: 'Back home',
          title: 'Every to-do has room for a\u00a0chat',
          description:
            'Leave a comment, reply to a friend, and tap the heart on the ones you\u00a0love.',
          screenAlt:
            'Aido to-do details for Pack for Lisbon with comments and hearts from\u00a0friends',
          commentsLink: 'Comments and hearts',
        },
        night: {
          time: '10 PM',
          moment: 'Before bed',
          title: 'AI looks back on your\u00a0week',
          description:
            'See how much you finished and when you do your best, plus one thing to try next\u00a0week.',
          screenAlt:
            'Aido AI report showing 87% completion, 13 of 15 done, bars for each day and one thing to try next\u00a0week',
          premiumNote: 'Your first weekly report is free, then it’s Premium',
          reportLink: 'AI reports',
        },
      },
      calendar: {
        title: 'Every finished day winds into\u00a0yarn',
        description:
          'Finish a to-do and that day winds up yarn in its category color. Take in a week, or a whole year, at a\u00a0glance.',
        views: {
          week: {
            label: 'A week',
            screenAlt: 'Aido weekly calendar with yarn in category colors under each\u00a0day',
          },
          year: {
            label: 'A year',
            screenAlt:
              'Aido yearly calendar with finished days colored in across twelve\u00a0months',
          },
        },
        guideLink: 'Explore the calendar',
        releaseLink: 'See everything new in 2.0.0',
      },
      devices: {
        title: 'Unfold it and see two\u00a0panes',
        description:
          'On iPad and an unfolded iPhone\u00a0Duo, details and comments open right beside your\u00a0list.',
        tabletAlt:
          'Aido on an iPad in landscape with the to-do list on the left and subtasks and comments on the\u00a0right',
        foldableAlt:
          'Aido on an unfolded iPhone\u00a0Duo with the weekly calendar and to-dos on the left and to-do details on the\u00a0right',
        listLabel: 'Supported devices',
        note: 'On Mac, the iPad app opens in a window. The app is available in English and\u00a0Korean.',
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
      invite: {
        title: 'Invite a friend, collect paw prints',
        description:
          'Friends who join from your link are added right away. Once they complete to-dos on 2\u00a0days, a paw print lands on your\u00a0board.',
        friendLabel: 'Your friend',
        friendWhen: 'Right when they join',
        friendReward: '7 days of Premium',
        myLabel: 'You',
        myWhen: 'Once they complete to-dos on 2\u00a0days',
        myReward: '7\u00a0days of Premium + 1\u00a0more friend',
        conditionNote:
          'Only days within 14\u00a0days of joining count, and several to-dos on the same day are 1\u00a0day. You can earn up to 30\u00a0days of Premium every 30\u00a0days, and 90\u00a0days in\u00a0total.',
        boardTitle: 'Paw print board',
        boardSummary: '{stamped} of {capacity} paw prints added',
        boardHint: 'Fill all 12 and a new board opens',
        guideLink: 'How friend invites work',
      },
      cats: {
        title: 'Nine cats are waiting for\u00a0you',
        description:
          'Pick your favorite for your profile. Keep at your to-dos and the same cats turn up as\u00a0badges,\u00a0too.',
        premiumNote: 'With Premium, your app\u00a0icon can be a\u00a0cat,\u00a0too.',
        guideLink: 'Customize Aido',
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
      premium: {
        title: 'Plenty for free, more with\u00a0Premium',
        description: 'The basics are free. See current subscription prices in the\u00a0app.',
        guideLink: 'See the full comparison',
      },
    },
    faq: {
      title: 'A few things you might be wondering',
      items: [
        {
          question: 'Is Aido free?',
          answer:
            'Yes, the basics are free. To-dos, the calendar, repeats, widgets and comments cost nothing, and you can add up to 5\u00a0friends. You also get 10\u00a0AI to-do requests and 3\u00a0recording summaries a month. Premium raises those limits and adds AI reports and repeat suggestions. See current prices in the\u00a0app.',
        },
        {
          question: 'How do I add a to-do by voice?',
          answer:
            'Tap the cat at the bottom right of To-dos and talk. Say several things at once and AI splits them up, filling in dates, times, repeats and categories. You can edit or uncheck any of them before adding. Each time you talk uses 1\u00a0AI request, however many to-dos come out of\u00a0it.',
        },
        {
          question: 'Can Aido record and summarize a meeting or class?',
          answer:
            'Yes, press and hold the cat to start recording. You get a summary, key points, to-dos and a transcript, and a notification when it’s ready, even if you close the screen. Free accounts get 3\u00a0recordings a month, up to 3\u00a0minutes each. With Premium, each can run up to 30\u00a0minutes.',
        },
        {
          question: 'Do dates fill in if I type instead of talk?',
          answer:
            'Yes. Write “Dentist tomorrow at 3pm” or “Laundry every Monday” as the title and the date, time and repeat fill in. Typing doesn’t use up your AI\u00a0requests.',
        },
        {
          question: 'What widgets does Aido have?',
          answer:
            'There are three: Today, Calendar and This year. On iPhone, Today and Calendar also fit on the Lock Screen. On Android, updating to 2.0.0 removes the widgets you had, so please add them to your home screen\u00a0again.',
        },
        {
          question: 'The Memos tab is gone. Where are my memos?',
          answer:
            'Your memos are safe and haven’t been deleted. Tap Export memos in Me to take them out as text and move them to another app. The Memos tab was removed in\u00a02.0.0.',
        },
        {
          question: 'Can friends see all my to-dos?',
          answer:
            'No, friends only see to-dos set to public. New to-dos start out public, so turn that off before saving anything you want to keep to\u00a0yourself.',
        },
        {
          question: 'Can couples or friends use one shared list?',
          answer:
            'No, everyone keeps their own list. You can see the to-dos you share with each other, comment on them and send a nudge. For a trip, one of you could take the hotel and the other the train tickets, and share\u00a0both.',
        },
        {
          question: 'Can I use Aido without friends?',
          answer:
            'Yes, every to-do feature works on your own. You can add friends later, whenever you\u00a0like.',
        },
        {
          question: 'Which devices does Aido work on?',
          answer:
            'Aido works on iPhone, iPad, Android phones and tablets, and Macs with Apple\u00a0silicon. You need iOS or iPadOS\u00a016.4, Android\u00a07.0 or macOS\u00a012, or later. On a Mac, the iPad app from the App\u00a0Store opens in a window. iPad and an unfolded iPhone\u00a0Duo show your list and details side by\u00a0side.',
        },
        {
          question: 'Can I bring in events from my calendar?',
          answer:
            'Yes, Aido copies the events you pick from your device calendar as to-dos. Free accounts can go 30\u00a0days ahead, and Premium 365\u00a0days. If you change the original event later, the to-do doesn’t\u00a0update.',
        },
        {
          question: 'Where does what I say get sent?',
          answer: aiDataUse.en,
        },
        {
          question: 'What do I get for inviting friends?',
          answer:
            'You and your friend each get 7\u00a0days of Premium. Your friend gets it right away when they accept within 7\u00a0days of joining. You get yours, plus room for 1\u00a0more friend, once they complete to-dos on 2\u00a0days within 14\u00a0days of joining. You can earn up to 30\u00a0days every 30\u00a0days and 90\u00a0days in total, with no cash value. See Article 13-2 of the Terms of Service for\u00a0details.',
        },
        {
          question: 'How do I delete my account?',
          answer:
            'Open the Me tab and tap Delete account at the bottom. If you can’t use the app, follow the account deletion page to request it by email. Deleting your account doesn’t cancel your subscription, so cancel it in the store\u00a0first.',
        },
      ],
    },
  },
};
