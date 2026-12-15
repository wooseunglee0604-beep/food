import type {
  ApplianceId,
  BudgetId,
  DietaryRestriction,
  DishItem,
  ExcludeReason,
  HabitEntry,
  MethodId,
  MethodOption,
  MoodId,
  MoodOption,
  StoreItem,
  UserPreferences,
} from '../types/moodMeal';

export const DISH_IMAGES = {
  sundubuRamen:
    'https://lh3.googleusercontent.com/aida/ALJJyrCo7K50WyDAnAsqosFaya_XeLq01ufiYhBDkP39vfpgkdGKKiy6CUaqwIi9VvGzee1Zazmt2L-wZd2zvcNupwOHOgTtDkhnEHHm9cwCYZUZQGHFz6QjsaNwW7NUiS-ORFZKGDZT45yUEJqrwbozAfhjU65D7vxKULqKdbJPjmdWDCC0pV7YfShjgTmt5yXo7GbXRvL9LKnm0r3-zhyrhmpbb2rcbng83RLRPLA8fyJx9iwAbbsL-w',
  eggSoyRice:
    'https://lh3.googleusercontent.com/aida/ALJJyrBERsNeHmTnAkNManTQ57UJ3Hh3i017Djofr5jp-Vgp7H-24aR5136Hp8ghg8Glqgj6UmtPJBcrQ5MUefan_bau_-amh0CoPOe--MV1844bfZyRX-S6Bc5LA9NzZgRbrBRDtsloNFCYTzZUYjnqBk8fgyhMTsUks1ZVSuIvcjsI7sV46zGL-eLFErrEEyXmciND9TFsb94KJZEalbONP_VVBaPIkQsQlKZ-frlmwymsmc_4p_Pv',
  kimchiJjigae:
    'https://lh3.googleusercontent.com/aida/ALJJyrDo5wSfjW-E4UkjOLY4e6trv6lv_wca3FybrDPA692PIMHzAkbP5W02hcF0WPDy_lmFseMqjVwzzNI96bAOMsIk15wzFRDWxqk7SD53FmAk28CYYMFfWNAogWP5EXqvL5HNP1hTVuj-UIEzOayUivJzMfeBmW5DuEp-LV0qgP41aIBqtGRMUmf3UO0pueVG-Lr5x6t0jGpSzDVYJyUPIfxL48wKMIgHiDQ_pTbuMZBvtefUFr2wIA',
  spicyTteokbokki: '/src/assets/images/spicy_tteokbokki_1796951221844.jpg',
  creamyOmurice: '/src/assets/images/creamy_omurice_1796951222452.jpg',
  salmonDonburi: '/src/assets/images/salmon_donburi_1796951223196.jpg',
};

export const MOOD_OPTIONS: MoodOption[] = [
  {
    id: '지침·피곤함',
    icon: 'bedtime',
    subtitle: '따뜻한 국물·설거지 최소',
    headline: '지치고 피곤한 오늘, 이런 메뉴 어때요?',
    iconTintClass: 'text-light-primary',
  },
  {
    id: '스트레스 폭발',
    icon: 'local_fire_department',
    subtitle: '매콤·바삭하게 확 풀리는 맛',
    headline: '스트레스 풀고 싶은 오늘, 이런 메뉴 어때요?',
    iconTintClass: 'text-light-primary',
  },
  {
    id: '우울·위로 필요',
    icon: 'rainy',
    subtitle: '부드럽고 포근한 집밥 느낌',
    headline: '따뜻한 위로가 필요한 오늘, 이런 메뉴 어때요?',
    iconTintClass: 'text-light-tertiary',
  },
  {
    id: '들뜸·특별한 날',
    icon: 'celebration',
    subtitle: '기분 내기 좋은 플렉스 메뉴',
    headline: '기분 좋은 특별한 오늘, 이런 메뉴 어때요?',
    iconTintClass: 'text-light-secondary',
  },
];

export const METHOD_OPTIONS: MethodOption[] = [
  { id: '10분 자취요리', icon: 'skillet', iconTintClass: 'text-light-primary' },
  { id: '배달·포장', icon: 'delivery_dining', iconTintClass: 'text-light-primary' },
  { id: '편의점 조합', icon: 'storefront', iconTintClass: 'text-light-tertiary' },
];

export const BUDGET_OPTIONS: BudgetId[] = ['1만원 이하', '1~2만원', '플렉스'];

export const EXCLUDE_REASONS: ExcludeReason[] = [
  '너무 헤비해요',
  '재료가 없어요',
  '배달로 바꿀래요',
];

export const NEIGHBORHOODS = ['연남동', '홍대입구', '망원동', '신촌', '강남역'];

export const ALL_APPLIANCES: ApplianceId[] = ['에어프라이어', '전자레인지', '가스레인지'];
export const ALL_RESTRICTIONS: DietaryRestriction[] = [
  '갑각류 제외',
  '매운맛 약함',
  '유제품 제외',
];

export const DEFAULT_PREFERENCES: UserPreferences = {
  appliances: [],
  restrictions: [],
  neighborhood: '',
  customAppliances: [],
  customRestrictions: [],
  customNeighborhoods: [],
};

export const DISH_CATALOG: DishItem[] = [
  // 1. 지침·피곤함 (기본 3종은 HTML 프로토타입과 100% 일치)
  {
    id: 'sundubu-ramen',
    name: '순두부 열라면',
    reason: '지친 퇴근길, 설거지 적은 따뜻한 국물',
    price: '4,500원',
    prepSummary: '8분 · 냄비 하나로 끝',
    img: DISH_IMAGES.sundubuRamen,
    moods: ['지침·피곤함', '스트레스 폭발'],
    methods: ['10분 자취요리', '편의점 조합'],
    budgets: ['1만원 이하'],
    spicy: true,
    appliances: ['가스레인지', '전자레인지'],
    tip: '순두부 반 모를 숟가락으로 큼직하게 떠 넣고 계란을 풀면 5분 만에 깊은 맛 완성.',
    flavorProfile: '국물류 선호',
    ingredients: ['열라면 1봉', '순두부 1/2모', '계란 1개', '대파 약간', '물 450ml'],
    recipeSteps: [
      {
        step: 1,
        title: '물과 스프 먼저 끓이기',
        detail: '냄비에 물 450ml와 분말·건더기 스프를 넣고 강불에서 끓여주세요. (물 양을 평소보다 조금 줄여야 순두부 수분과 딱 맞아요)',
        duration: '2분',
        icon: 'water_drop',
      },
      {
        step: 2,
        title: '면과 순두부 큼직하게 넣기',
        detail: '물이 끓으면 면을 넣고 1분 뒤 숟가락으로 순두부 반 모를 큼직하게 떠 넣어 3분간 더 끓입니다.',
        duration: '4분',
        icon: 'soup_kitchen',
      },
      {
        step: 3,
        title: '계란 올리고 대파로 마무리',
        detail: '불을 끄기 30초 전 계란을 가운데 올리고 썬 대파와 후추를 톡톡 뿌리면 완성!',
        duration: '2분',
        icon: 'egg',
      },
    ],
  },
  {
    id: 'egg-soy-rice',
    name: '계란 간장밥',
    reason: '기운 없을 때 5분 만에 완성',
    price: '2,800원',
    prepSummary: '5분 · 전자레인지',
    img: DISH_IMAGES.eggSoyRice,
    moods: ['지침·피곤함', '우울·위로 필요'],
    methods: ['10분 자취요리', '편의점 조합'],
    budgets: ['1만원 이하'],
    appliances: ['전자레인지'],
    tip: '따뜻한 즉석밥 위에 버터 한 조각, 반숙 계란후라이, 진간장 1스푼과 참기름으로 마무리.',
    flavorProfile: '간편 한 그릇',
    ingredients: ['즉석밥 1개', '계란 1~2개', '진간장 1스푼', '버터 1조각(또는 참기름)', '조미김'],
    recipeSteps: [
      {
        step: 1,
        title: '따뜻한 밥과 버터 준비하기',
        detail: '즉석밥을 전자레인지에 1분 30초 데운 뒤 그릇에 담고 가운데 버터 한 조각을 올려 녹여주세요.',
        duration: '2분',
        icon: 'microwave',
      },
      {
        step: 2,
        title: '전자레인지 반숙 수란 만들기',
        detail: '작은 머그컵에 물 반 컵과 계란을 넣고 노른자를 포크로 한 번 콕 찌른 뒤 50초~1분 돌려 반숙을 만듭니다.',
        duration: '1분',
        icon: 'egg',
      },
      {
        step: 3,
        title: '간장·참기름·김가루 비비기',
        detail: '밥 위에 계란을 얹고 진간장 1스푼, 참기름 반 스푼을 두른 뒤 조미김을 잘라 곁들이세요.',
        duration: '2분',
        icon: 'rice_bowl',
      },
    ],
  },
  {
    id: 'kimchi-jjigae',
    name: '1인 김치찌개',
    reason: '든든하게 속 채우는 집밥',
    price: '6,200원',
    prepSummary: '12분 · 1인분',
    img: DISH_IMAGES.kimchiJjigae,
    moods: ['지침·피곤함', '우울·위로 필요'],
    methods: ['10분 자취요리', '배달·포장'],
    budgets: ['1만원 이하', '1~2만원'],
    appliances: ['가스레인지', '전자레인지'],
    tip: '묵은지와 참치캔 기름을 살짝 볶은 뒤 물과 두부만 넣어도 식당 퀄리티가 나와요.',
    flavorProfile: '국물류 선호',
    ingredients: ['신김치 1컵', '참치캔(또는 돼지고기) 1개', '두부 1/3모', '고춧가루 1/2스푼', '물 300ml'],
    recipeSteps: [
      {
        step: 1,
        title: '김치와 참치 기름 볶기',
        detail: '가위로 먹기 좋게 자른 신김치를 냄비에 넣고 참치캔 기름과 함께 2분간 달달 볶아 감칠맛을 끌어올립니다.',
        duration: '3분',
        icon: 'skillet',
      },
      {
        step: 2,
        title: '물과 양념 넣고 끓이기',
        detail: '물 300ml, 고춧가루 1/2스푼, 참치를 모두 넣고 중불에서 6분간 보글보글 끓여주세요.',
        duration: '6분',
        icon: 'local_fire_department',
      },
      {
        step: 3,
        title: '두부 넣고 한소끔 더 끓이기',
        detail: '깍둑썬 두부와 대파를 올려 3분만 더 끓이면 밥 한 공기 뚝딱 비우는 집밥 완성!',
        duration: '3분',
        icon: 'soup_kitchen',
      },
    ],
  },

  // 스트레스 폭발 메뉴
  {
    id: 'rose-tteokbokki',
    name: '로제 떡볶이 & 군만두',
    reason: '매콤 꾸덕한 소스로 스트레스 한 번에 해소',
    price: '11,500원',
    prepSummary: '배달 20분 · 1인 세트',
    img: DISH_IMAGES.spicyTteokbokki,
    moods: ['스트레스 폭발', '들뜸·특별한 날'],
    methods: ['배달·포장', '10분 자취요리'],
    budgets: ['1만원 이하', '1~2만원'],
    heavy: true,
    spicy: true,
    dairy: true,
    appliances: ['에어프라이어', '전자레인지'],
    tip: '바삭하게 구운 냉동 군만두를 로제 소스에 찍어 먹으면 겉바속촉 조합 완성.',
    flavorProfile: '매콤·꾸덕 선호',
  },
  {
    id: 'buldak-cheese-gratin',
    name: '편의점 불닭 치즈 리조또',
    reason: '불닭+삼각김밥+모짜렐라의 실패 없는 화끈 조합',
    price: '5,400원',
    prepSummary: '4분 · 전자레인지',
    img: DISH_IMAGES.spicyTteokbokki,
    moods: ['스트레스 폭발'],
    methods: ['편의점 조합', '10분 자취요리'],
    budgets: ['1만원 이하'],
    heavy: true,
    spicy: true,
    dairy: true,
    appliances: ['전자레인지'],
    tip: '전주비빔 삼각김밥을 부숴 불닭 소스에 비빈 뒤 스트링치즈를 올려 1분 30초 돌리세요.',
    flavorProfile: '매콤·꾸덕 선호',
  },
  {
    id: 'mala-tang-solo',
    name: '얼얼한 1인 마라탕',
    reason: '알싸한 마라향으로 머릿속까지 개운해지는 한 그릇',
    price: '13,500원',
    prepSummary: '배달 25분 · 2단계 맵기',
    img: DISH_IMAGES.sundubuRamen,
    moods: ['스트레스 폭발', '지침·피곤함'],
    methods: ['배달·포장'],
    budgets: ['1~2만원', '플렉스'],
    spicy: true,
    tip: '분모자와 푸주, 숙주를 넉넉히 담고 땅콩소스 조금 곁들이면 덜 자극적이에요.',
    flavorProfile: '국물류 선호',
  },

  // 우울·위로 필요 메뉴
  {
    id: 'tornado-omurice',
    name: '토네이도 데미 오무라이스',
    reason: '부드러운 달걀 이불에 진한 데미글라스 소스의 위로',
    price: '9,800원',
    prepSummary: '10분 · 부드러운 식감',
    img: DISH_IMAGES.creamyOmurice,
    moods: ['우울·위로 필요', '들뜸·특별한 날'],
    methods: ['10분 자취요리', '배달·포장'],
    budgets: ['1만원 이하', '1~2만원'],
    dairy: true,
    appliances: ['가스레인지', '전자레인지'],
    tip: '달걀 2개에 우유 1스푼을 섞어 약불에서 천천히 익히면 훨씬 폭신해져요.',
    flavorProfile: '부드러운 집밥',
    ingredients: ['밥 1공기', '계란 2개', '우유 1스푼', '버터 또는 식용유', '시판 데미그라스/돈까스 소스'],
    recipeSteps: [
      {
        step: 1,
        title: '버터 볶음밥 준비하기',
        detail: '달군 팬에 밥과 케첩(또는 간장) 반 스푼을 살짝 볶아 접시에 둥글게 담아주세요.',
        duration: '3분',
        icon: 'skillet',
      },
      {
        step: 2,
        title: '촉촉한 계란 이불 부치기',
        detail: '계란 2개에 우유 1스푼을 풀고 약불에서 젓가락으로 살살 저으며 반숙 스크램블처럼 넓게 익혀 밥 위에 덮습니다.',
        duration: '4분',
        icon: 'egg',
      },
      {
        step: 3,
        title: '소스 데워 올리기',
        detail: '전자레인지에 30초 데운 데미그라스 소스를 부드럽게 끼얹으면 완성!',
        duration: '2분',
        icon: 'restaurant',
      },
    ],
  },
  {
    id: 'tuna-mayo-ochazuke',
    name: '가쓰오부시 온소바·우동',
    reason: '속이 편안해지는 맑고 따뜻한 멸치·가쓰오 육수',
    price: '6,800원',
    prepSummary: '6분 · 전자레인지',
    img: DISH_IMAGES.sundubuRamen,
    moods: ['우울·위로 필요', '지침·피곤함'],
    methods: ['편의점 조합', '10분 자취요리'],
    budgets: ['1만원 이하'],
    appliances: ['전자레인지', '가스레인지'],
    tip: '편의점 생우동에 유부초밥 2개를 곁들이면 든든하고 따뜻한 위로 한 상.',
    flavorProfile: '국물류 선호',
    ingredients: ['생우동면 1봉', '쯔유 2스푼(또는 액상스프)', '물 350ml', '유부/대파 약간'],
    recipeSteps: [
      {
        step: 1,
        title: '따뜻한 가쓰오 육수 끓이기',
        detail: '용기나 냄비에 물 350ml와 쯔유 2스푼을 섞어 뜨겁게 끓여주세요.',
        duration: '2분',
        icon: 'water_drop',
      },
      {
        step: 2,
        title: '우동면 2분 데우기',
        detail: '생우동면을 넣고 면이 풀릴 때까지 약 2분간 끓이거나 전자레인지에 3분 돌립니다.',
        duration: '3분',
        icon: 'microwave',
      },
      {
        step: 3,
        title: '유부·김가루 올려 완성',
        detail: '송송 썬 대파와 김가루, 가쓰오부시를 한 줌 올리면 따뜻한 온우동 완성!',
        duration: '1분',
        icon: 'soup_kitchen',
      },
    ],
  },
  {
    id: 'samgyetang-pouch',
    name: '들깨 반계탕 & 깍두기',
    reason: '보양식처럼 든든하게 기력을 채워주는 따뜻한 한 그릇',
    price: '12,000원',
    prepSummary: '7분 · 간편 데우기',
    img: DISH_IMAGES.kimchiJjigae,
    moods: ['우울·위로 필요', '지침·피곤함'],
    methods: ['편의점 조합', '배달·포장', '10분 자취요리'],
    budgets: ['1~2만원', '1만원 이하'],
    appliances: ['전자레인지', '가스레인지'],
    tip: '파우치 삼계탕을 전자레인지 용기에 옮겨 데운 뒤 후추와 들깨가루를 톡톡 뿌려보세요.',
    flavorProfile: '부드러운 집밥',
    ingredients: ['시판 반계탕 파우치 1팩', '들깨가루 1스푼', '대파 약간', '후추·소금'],
    recipeSteps: [
      {
        step: 1,
        title: '내열 용기에 옮겨 담기',
        detail: '반계탕 파우치를 뜯어 깊은 내열 그릇이나 작은 냄비에 부어주세요.',
        duration: '1분',
        icon: 'soup_kitchen',
      },
      {
        step: 2,
        title: '속까지 따뜻하게 데우기',
        detail: '전자레인지 5분(랩 또는 덮개 사용) 또는 중불 냄비에서 5분간 보글보글 데웁니다.',
        duration: '5분',
        icon: 'microwave',
      },
      {
        step: 3,
        title: '들깨가루·후추 톡톡',
        detail: '들깨가루 1스푼과 대파, 후추를 올려 고소하게 마무리하세요.',
        duration: '1분',
        icon: 'restaurant',
      },
    ],
  },

  // 들뜸·특별한 날 메뉴
  {
    id: 'salmon-donburi',
    name: '생연어 아보카도 사케동',
    reason: '오늘 하루 수고한 나에게 주는 신선한 플렉스 한 그릇',
    price: '16,500원',
    prepSummary: '배달 20분 · 신선 포장',
    img: DISH_IMAGES.salmonDonburi,
    moods: ['들뜸·특별한 날', '우울·위로 필요'],
    methods: ['배달·포장', '10분 자취요리'],
    budgets: ['1~2만원', '플렉스'],
    tip: '생와사비를 간장에 풀지 말고 연어 위에 살짝 올려 먹으면 풍미가 두 배로 살아나요.',
    flavorProfile: '신선·프리미엄',
    ingredients: ['횟감용 생연어 150g', '아보카도 1/2개', '따뜻한 밥 1공기', '쯔유(또는 간장) 2스푼', '생와사비'],
    recipeSteps: [
      {
        step: 1,
        title: '밥 밑간 후 그릇에 담기',
        detail: '따뜻한 밥에 쯔유(또는 식초·설탕 약간)를 가볍게 섞어 한 김 식힌 뒤 덮밥 그릇에 담습니다.',
        duration: '3분',
        icon: 'rice_bowl',
      },
      {
        step: 2,
        title: '연어·아보카도 슬라이스',
        detail: '생연어와 아보카도를 먹기 좋은 두께로 썰어 밥 위에 부채꼴로 예쁘게 올려주세요.',
        duration: '4분',
        icon: 'restaurant',
      },
      {
        step: 3,
        title: '와사비와 쪽파 곁들이기',
        detail: '생와사비 한 꼬집과 쪽파, 무순을 올리면 일식당 부럽지 않은 사케동 완성!',
        duration: '2분',
        icon: 'auto_awesome',
      },
    ],
  },
  {
    id: 'airfryer-steak-pasta',
    name: '에어프라이어 부채살 스테이크',
    reason: '집에서도 레스토랑처럼 근사하게 즐기는 자취 플렉스',
    price: '18,900원',
    prepSummary: '14분 · 에어프라이어',
    img: DISH_IMAGES.salmonDonburi,
    moods: ['들뜸·특별한 날'],
    methods: ['10분 자취요리'],
    budgets: ['1~2만원', '플렉스'],
    heavy: true,
    requiresIngredients: true,
    appliances: ['에어프라이어'],
    tip: '올리브유와 허브솔트를 발라 200도에서 앞뒤 6분씩 굽고 3분 레스팅하면 육즙 가득.',
    flavorProfile: '신선·프리미엄',
    ingredients: ['부채살 스테이크 200g', '올리브유 1스푼', '허브솔트·후추', '방울토마토·아스파라거스'],
    recipeSteps: [
      {
        step: 1,
        title: '고기 핏물 닦고 시즈닝하기',
        detail: '키친타월로 고기 겉면의 핏물을 닦아내고 올리브유와 허브솔트를 골고루 발라줍니다.',
        duration: '2분',
        icon: 'restaurant',
      },
      {
        step: 2,
        title: '200도 에어프라이어 앞뒤 굽기',
        detail: '에어프라이어 200도에서 6분 구운 뒤, 뒤집어서 채소와 함께 5~6분 더 구워주세요.',
        duration: '11분',
        icon: 'local_fire_department',
      },
      {
        step: 3,
        title: '2분 레스팅 후 썰기',
        detail: '꺼낸 직후 바로 자르지 말고 2분간 두어 육즙을 가둔 뒤 먹기 좋게 썰면 완성!',
        duration: '2분',
        icon: 'timer',
      },
    ],
  },
  {
    id: 'cvs-truffle-pasta-pairing',
    name: '트러플 크림 파스타 & 감바스',
    reason: '편의점 밀키트로 5분 만에 차리는 홈파티 테이블',
    price: '14,800원',
    prepSummary: '5분 · 전자레인지',
    img: DISH_IMAGES.creamyOmurice,
    moods: ['들뜸·특별한 날', '스트레스 폭발'],
    methods: ['편의점 조합'],
    budgets: ['1~2만원', '플렉스'],
    heavy: true,
    dairy: true,
    shellfish: true,
    appliances: ['전자레인지'],
    tip: '편의점 트러플 파스타에 마늘바게트를 곁들이면 와인 안주로도 완벽해요.',
    flavorProfile: '신선·프리미엄',
  },

  // 추가 다양한 조합 커버 (배달/편의점/플렉스/저가)
  {
    id: 'doenjang-chadol-rice',
    name: '차돌 된장찌개 1인 정식',
    reason: '구수하고 깔끔해서 매일 먹어도 질리지 않는 집밥 정석',
    price: '9,500원',
    prepSummary: '배달 22분 · 1인 반상',
    img: DISH_IMAGES.kimchiJjigae,
    moods: ['지침·피곤함', '우울·위로 필요'],
    methods: ['배달·포장'],
    budgets: ['1만원 이하', '1~2만원'],
    tip: '계란찜 추가 옵션이 있다면 꼭 함께 주문해보세요. 속이 훨씬 편안해집니다.',
    flavorProfile: '국물류 선호',
  },
  {
    id: 'chicken-mayo-cup',
    name: '치킨마요 덮밥 & 미소된장국',
    reason: '가볍고 빠르게 배 채우기 좋은 가성비 1등 메뉴',
    price: '5,200원',
    prepSummary: '3분 · 전자레인지',
    img: DISH_IMAGES.eggSoyRice,
    moods: ['지침·피곤함', '우울·위로 필요'],
    methods: ['편의점 조합', '배달·포장'],
    budgets: ['1만원 이하'],
    appliances: ['전자레인지'],
    tip: '마요네즈를 너무 많이 뿌리기보다 김가루를 넉넉히 뿌려 담백하게 즐겨보세요.',
    flavorProfile: '간편 한 그릇',
  },
  {
    id: 'crispy-chicken-tenders',
    name: '바삭한 순살치킨 & 치즈볼',
    reason: '와그작 씹는 식감으로 스트레스가 날아가는 야식 조합',
    price: '17,500원',
    prepSummary: '배달 25분 · 1인 반마리',
    img: DISH_IMAGES.spicyTteokbokki,
    moods: ['스트레스 폭발', '들뜸·특별한 날'],
    methods: ['배달·포장'],
    budgets: ['1~2만원', '플렉스'],
    heavy: true,
    spicy: true,
    dairy: true,
    tip: '양념 반 후라이드 반 또는 1인 순살 세트로 시키면 남기지 않고 딱 좋아요.',
    flavorProfile: '매콤·꾸덕 선호',
  },
  {
    id: 'airfryer-mandoo-ramen',
    name: '에어프라이어 비빔만두 & 쫄면',
    reason: '설거지 최소, 새콤매콤한 맛으로 입맛 확 살아나는 한 끼',
    price: '6,400원',
    prepSummary: '10분 · 에어프라이어',
    img: DISH_IMAGES.spicyTteokbokki,
    moods: ['스트레스 폭발', '지침·피곤함'],
    methods: ['10분 자취요리', '편의점 조합'],
    budgets: ['1만원 이하'],
    spicy: true,
    appliances: ['에어프라이어'],
    tip: '만두에 식용유를 살짝 발라 에어프라이어 180도 10분 돌리면 튀긴 듯 바삭해요.',
    flavorProfile: '매콤·꾸덕 선호',
  },
  {
    id: 'premium-truffle-steak-bowl',
    name: '트러플 스테이크 덮밥 (특)',
    reason: '특별한 날 기분 제대로 낼 수 있는 프리미엄 혼밥',
    price: '24,000원',
    prepSummary: '배달 25분 · 프리미엄',
    img: DISH_IMAGES.salmonDonburi,
    moods: ['들뜸·특별한 날'],
    methods: ['배달·포장'],
    budgets: ['플렉스', '1~2만원'],
    heavy: true,
    tip: '수란을 터뜨려 밥과 와사비, 고기를 한 점씩 올려 먹으면 조화가 최고예요.',
    flavorProfile: '신선·프리미엄',
  },
];

export const STORES_BY_NEIGHBORHOOD: Record<string, StoreItem[]> = {
  연남동: [
    {
      id: 'yeonnam-bam',
      rank: 1,
      pinLabel: '1 밤부엌',
      name: '연남동 밤부엌',
      distance: '180m',
      walkTime: '도보 3분',
      rating: '4.9',
      badge: '가장 가까움',
      description: '1인분 포장·배달 가능 · 포장 시 1,000원 할인',
      pinPos: { top: '24px', left: '32px' },
      address: '서울 마포구 연남로 23길 14 1층',
      openHours: '11:30 - 23:30 (혼밥석 8석)',
    },
    {
      id: 'hongdae-bunsik',
      rank: 2,
      pinLabel: '2 24시 분식',
      name: '홍대 24시 분식집',
      distance: '340m',
      walkTime: '도보 5분',
      rating: '4.7',
      description: '최소주문 6,000원 · 심야 영업',
      pinPos: { top: '16px', right: '24px' },
      address: '서울 마포구 동교로 198',
      openHours: '24시간 연중무휴',
    },
    {
      id: 'honbab-jeongseok',
      rank: 3,
      pinLabel: '3 혼밥의 정석',
      name: '혼밥의 정석 연남점',
      distance: '490m',
      walkTime: '도보 7분',
      rating: '4.8',
      description: '1인 바 테이블 완비 · 픽업 10분 소요',
      pinPos: { bottom: '16px', right: '16px' },
      address: '서울 마포구 성미산로 167',
      openHours: '11:00 - 22:00',
    },
  ],
  홍대입구: [
    {
      id: 'hongdae-table',
      rank: 1,
      pinLabel: '1 심야식당',
      name: '홍대 심야 1인 식탁',
      distance: '150m',
      walkTime: '도보 2분',
      rating: '4.9',
      badge: '가장 가까움',
      description: '1인 세트 특화 · 빠른 픽업 가능',
      pinPos: { top: '24px', left: '32px' },
      address: '서울 마포구 양화로 165',
      openHours: '12:00 - 02:00',
    },
    {
      id: 'hongdae-bunsik-2',
      rank: 2,
      pinLabel: '2 역전분식',
      name: '홍대입구역 9번 출구 분식',
      distance: '290m',
      walkTime: '도보 4분',
      rating: '4.7',
      description: '포장 10% 할인 · 키오스크 주문',
      pinPos: { top: '16px', right: '24px' },
      address: '서울 마포구 어울마당로 121',
      openHours: '10:30 - 23:00',
    },
    {
      id: 'hongdae-kitchen',
      rank: 3,
      pinLabel: '3 온기부엌',
      name: '서교동 온기부엌',
      distance: '460m',
      walkTime: '도보 7분',
      rating: '4.8',
      description: '따뜻한 집밥 정식 · 배달비 무료',
      pinPos: { bottom: '16px', right: '16px' },
      address: '서울 마포구 와우산로 29길',
      openHours: '11:00 - 21:30',
    },
  ],
  망원동: [
    {
      id: 'mangwon-table',
      rank: 1,
      pinLabel: '1 망원한끼',
      name: '망원동 오늘한끼',
      distance: '210m',
      walkTime: '도보 3분',
      rating: '4.9',
      badge: '가장 가까움',
      description: '시장 근처 가성비 맛집 · 포장 1,000원 할인',
      pinPos: { top: '24px', left: '32px' },
      address: '서울 마포구 포은로 89',
      openHours: '11:30 - 22:00',
    },
    {
      id: 'mangwon-noodle',
      rank: 2,
      pinLabel: '2 시장국수',
      name: '망원시장 따뜻한 국수',
      distance: '380m',
      walkTime: '도보 6분',
      rating: '4.8',
      description: '1인 혼밥 추천 · 조리 5분 내외',
      pinPos: { top: '16px', right: '24px' },
      address: '서울 마포구 망원로 8길 22',
      openHours: '10:00 - 21:00',
    },
    {
      id: 'mangwon-bistro',
      rank: 3,
      pinLabel: '3 포은식당',
      name: '포은길 작은식당',
      distance: '520m',
      walkTime: '도보 8분',
      rating: '4.7',
      description: '신선 재료 당일 소진 · 배달 가능',
      pinPos: { bottom: '16px', right: '16px' },
      address: '서울 마포구 희우정로 16길',
      openHours: '11:30 - 21:30',
    },
  ],
  신촌: [
    {
      id: 'sinchon-solo',
      rank: 1,
      pinLabel: '1 연세밥상',
      name: '신촌 1인 연세밥상',
      distance: '160m',
      walkTime: '도보 2분',
      rating: '4.8',
      badge: '가장 가까움',
      description: '자취생 인기 1위 · 공기밥 무한 리필',
      pinPos: { top: '24px', left: '32px' },
      address: '서울 서대문구 연세로 5다길',
      openHours: '10:30 - 23:00',
    },
    {
      id: 'sinchon-night',
      rank: 2,
      pinLabel: '2 24시 찌개',
      name: '신촌 24시 1인 찌개',
      distance: '310m',
      walkTime: '도보 5분',
      rating: '4.7',
      description: '새벽 배달 가능 · 계란후라이 서비스',
      pinPos: { top: '16px', right: '24px' },
      address: '서울 서대문구 명물길 31',
      openHours: '24시간 영업',
    },
    {
      id: 'sinchon-bowl',
      rank: 3,
      pinLabel: '3 덮밥연구소',
      name: '창천동 덮밥연구소',
      distance: '470m',
      walkTime: '도보 7분',
      rating: '4.9',
      description: '배달 평점 1위 · 깔끔한 1인 포장',
      pinPos: { bottom: '16px', right: '16px' },
      address: '서울 서대문구 창천동 52-12',
      openHours: '11:00 - 22:30',
    },
  ],
  강남역: [
    {
      id: 'gangnam-quick',
      rank: 1,
      pinLabel: '1 테헤란밥상',
      name: '강남 1인 테헤란밥상',
      distance: '190m',
      walkTime: '도보 3분',
      rating: '4.8',
      badge: '가장 가까움',
      description: '직장인 혼밥 성지 · 포장 5분 픽업',
      pinPos: { top: '24px', left: '32px' },
      address: '서울 강남구 강남대로 96길 18',
      openHours: '11:00 - 22:30',
    },
    {
      id: 'gangnam-bunsik',
      rank: 2,
      pinLabel: '2 강남심야분식',
      name: '역삼 24시 프리미엄 분식',
      distance: '350m',
      walkTime: '도보 5분',
      rating: '4.7',
      description: '최소주문 8,000원 · 심야 배달',
      pinPos: { top: '16px', right: '24px' },
      address: '서울 강남구 테헤란로 4길 38',
      openHours: '24시간 영업',
    },
    {
      id: 'gangnam-don',
      rank: 3,
      pinLabel: '3 사케동하우스',
      name: '서초 연어·덮밥 하우스',
      distance: '510m',
      walkTime: '도보 8분',
      rating: '4.9',
      description: '프리미엄 1인 보울 · 1인 바 좌석',
      pinPos: { bottom: '16px', right: '16px' },
      address: '서울 서초구 사임당로 174',
      openHours: '11:30 - 21:30',
    },
  ],
};

export const INITIAL_HABIT_LOGS: HabitEntry[] = [
  {
    id: 'seed-1',
    dishId: 'egg-soy-rice',
    dishName: '계란 간장밥 & 구운 김',
    dishImg: DISH_IMAGES.eggSoyRice,
    mood: '지침·피곤함',
    method: '10분 자취요리',
    dateLabel: '12월 2일 · 12:40',
    note: '전자레인지 5분 간편 한 그릇',
    flavorProfile: '간편 한 그릇',
  },
  {
    id: 'seed-2',
    dishId: 'kimchi-jjigae',
    dishName: '1인 김치찌개',
    dishImg: DISH_IMAGES.kimchiJjigae,
    mood: '우울·위로 필요',
    method: '10분 자취요리',
    dateLabel: '11월 30일 · 20:15',
    note: '따뜻한 집밥 스타일로 위로',
    flavorProfile: '국물류 선호',
  },
];

export function getRecommendedDishes(
  mood: MoodId,
  method: MethodId,
  budget: BudgetId,
  exclusions: ExcludeReason[],
  preferences: UserPreferences,
  rotationOffset: number
): DishItem[] {
  const scored = DISH_CATALOG.map((dish, originalIndex) => {
    let score = 0;

    if (dish.moods.includes(mood)) score += 100;
    if (dish.methods.includes(method)) score += 60;
    if (dish.budgets.includes(budget)) score += 45;

    // Exclusions
    if (exclusions.includes('너무 헤비해요') && dish.heavy) score -= 120;
    if (exclusions.includes('재료가 없어요') && dish.requiresIngredients) score -= 120;
    if (exclusions.includes('배달로 바꿀래요') && !dish.methods.includes('배달·포장')) {
      score -= 100;
    }

    // Dietary restrictions (built-in + custom keywords)
    if (preferences.restrictions.includes('갑각류 제외') && dish.shellfish) score -= 200;
    if (preferences.restrictions.includes('매운맛 약함') && dish.spicy) score -= 90;
    if (preferences.restrictions.includes('유제품 제외') && dish.dairy) score -= 120;

    const dishText = `${dish.name} ${dish.reason} ${dish.tip} ${dish.prepSummary}`.toLowerCase();
    for (const restriction of preferences.restrictions) {
      if (
        restriction === '갑각류 제외' ||
        restriction === '매운맛 약함' ||
        restriction === '유제품 제외'
      ) {
        continue;
      }
      const keyword = restriction
        .replace(/(제외|알레르기|못먹음|안먹음|싫어함|금지)/g, '')
        .trim()
        .toLowerCase();
      if (keyword && dishText.includes(keyword)) {
        score -= 180;
      }
    }

    // Appliance match bonus for self-cooking (built-in + custom synonyms)
    if (
      method === '10분 자취요리' &&
      dish.appliances &&
      preferences.appliances.length > 0
    ) {
      const normalizedAppliances = new Set<string>(preferences.appliances);
      for (const app of preferences.appliances) {
        if (app.includes('인덕션') || app.includes('하이라이트') || app.includes('버너') || app.includes('냄비')) {
          normalizedAppliances.add('가스레인지');
        }
        if (app.includes('오븐') || app.includes('토스터')) {
          normalizedAppliances.add('에어프라이어');
        }
        if (app.includes('포트') || app.includes('렌지')) {
          normalizedAppliances.add('전자레인지');
        }
      }
      const hasAppliance =
        dish.appliances.some((a) => normalizedAppliances.has(a)) ||
        preferences.appliances.some((a) => dishText.includes(a.toLowerCase()));
      if (hasAppliance) score += 20;
      else score -= 40;
    }

    return { dish, score, originalIndex };
  });

  // Sort strictly by score descending, preserving original catalog order on ties
  scored.sort((a, b) => b.score - a.score || a.originalIndex - b.originalIndex);

  // When rotationOffset is 0 and no exclusions override, return top 3 directly so initial view matches prototype
  if (rotationOffset === 0) {
    return scored.slice(0, 3).map((s) => s.dish);
  }

  // On re-recommend, rotate within the top 6 eligible candidates so user sees fresh items immediately
  const poolSize = Math.min(6, scored.length);
  const topPool = scored.slice(0, poolSize).map((s) => s.dish);
  const shift = rotationOffset % poolSize;
  const rotated = [...topPool.slice(shift), ...topPool.slice(0, shift)];
  return rotated.slice(0, 3);
}

export function getStoresForNeighborhood(neighborhood: string): StoreItem[] {
  const target = neighborhood.trim();
  if (!target) {
    return STORES_BY_NEIGHBORHOOD['연남동'];
  }
  if (STORES_BY_NEIGHBORHOOD[target]) {
    return STORES_BY_NEIGHBORHOOD[target];
  }

  const shortName = target.replace(/(동|역|구)$/, '') || target;
  return [
    {
      id: `custom-${target}-1`,
      rank: 1,
      pinLabel: `1 ${shortName}부엌`,
      name: `${target} 밤부엌`,
      distance: '170m',
      walkTime: '도보 3분',
      rating: '4.9',
      badge: '가장 가까움',
      description: '1인분 포장·배달 가능 · 포장 시 1,000원 할인',
      pinPos: { top: '24px', left: '32px' },
      address: `${target} 중심가 12-4 1층`,
      openHours: '11:30 - 23:30 (혼밥석 완비)',
    },
    {
      id: `custom-${target}-2`,
      rank: 2,
      pinLabel: '2 24시 분식',
      name: `${shortName} 24시 분식집`,
      distance: '320m',
      walkTime: '도보 5분',
      rating: '4.7',
      description: '최소주문 6,000원 · 심야 영업',
      pinPos: { top: '16px', right: '24px' },
      address: `${target} 메인로 84`,
      openHours: '24시간 연중무휴',
    },
    {
      id: `custom-${target}-3`,
      rank: 3,
      pinLabel: '3 혼밥의 정석',
      name: `혼밥의 정석 ${shortName}점`,
      distance: '480m',
      walkTime: '도보 7분',
      rating: '4.8',
      description: '1인 바 테이블 완비 · 픽업 10분 소요',
      pinPos: { bottom: '16px', right: '16px' },
      address: `${target} 역세권길 41`,
      openHours: '11:00 - 22:00',
    },
  ];
}

export function getDishRecipe(dish: DishItem) {
  if (dish.ingredients && dish.recipeSteps && dish.recipeSteps.length > 0) {
    return {
      ingredients: dish.ingredients,
      steps: dish.recipeSteps,
    };
  }

  return {
    ingredients: [`${dish.name} 주재료`, '간편 소스/양념', '대파 또는 곁들임 토핑'],
    steps: [
      {
        step: 1,
        title: '재료 손질 및 용기 준비',
        detail: `${dish.name} 재료를 한입 크기로 준비하고 조리도구(냄비 또는 전자레인지 용기)에 담아주세요.`,
        duration: '2분',
        icon: 'restaurant',
      },
      {
        step: 2,
        title: '핵심 조리 진행하기',
        detail: dish.tip,
        duration: '5분',
        icon: 'skillet',
      },
      {
        step: 3,
        title: '그릇에 담아 마무리하기',
        detail: '먹기 좋게 그릇에 옮겨 담고 기호에 맞게 후추나 참기름을 살짝 둘러 완성하세요.',
        duration: '1분',
        icon: 'auto_awesome',
      },
    ],
  };
}

