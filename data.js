/**
 * 대한민국 주요 명산 데이터, 계절별 안전 가이드 및 갤러리 아카이브
 */

export const MOUNTAINS = [
  {
    id: 'seoraksan',
    name: '설악산',
    peak: '대청봉 (Daecheongbong)',
    region: '강원',
    elevation: 1708,
    difficulty: '상급',
    duration: '8시간 30분',
    distance: 16.4,
    temp: -2.4,
    featured: true,
    themes: ['일출 명소', '암릉 산행', '설산'],
    coordinates: '38.1194° N, 128.4656° E',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    summary: '화강암 암릉과 공룡능선의 압도적 스카이라인, 동해 일출을 품은 대한민국 대표 고산.',
    elevationProfile: [
      { label: '오색', alt: 350 },
      { label: '설악폭포', alt: 780 },
      { label: '대피소', alt: 1240 },
      { label: '대청봉', alt: 1708 },
      { label: '희운각', alt: 1050 },
      { label: '소공원', alt: 240 }
    ],
    courses: [
      { name: '오색 ~ 대청봉 왕복 (최단 급경사)', distance: '10.0 km', duration: '5시간 30분', note: '가파른 돌계단 연속' },
      { name: '한계령 ~ 대청봉 ~ 설악동 종주', distance: '16.4 km', duration: '8시간 30분', note: '서북능선 조망 우수' }
    ],
    checklist: ['방풍/방수 하드쉘 재킷', '아이젠 및 스패츠 (동절기)', '트레킹 폴 1쌍', '행동식 및 전해질 보충제', '헤드랜턴 (일출 산행)', '비상 보온포']
  },
  {
    id: 'hallasan',
    name: '한라산',
    peak: '백록담 (Baengnokdam)',
    region: '제주',
    elevation: 1947,
    difficulty: '상급',
    duration: '9시간 00분',
    distance: 19.2,
    temp: -3.8,
    featured: true,
    themes: ['설산', '일출 명소'],
    coordinates: '33.3617° N, 126.5292° E',
    image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80',
    summary: '남한 최고봉이자 화산 분화구 백록담을 품은 한반도 최남단 알파인 명산.',
    elevationProfile: [
      { label: '성판악', alt: 750 },
      { label: '속밭', alt: 1050 },
      { label: '사라오름', alt: 1320 },
      { label: '진달래밭', alt: 1500 },
      { label: '백록담', alt: 1947 },
      { label: '관음사', alt: 620 }
    ],
    courses: [
      { name: '성판악 ~ 백록담 ~ 관음사 코스', distance: '19.2 km', duration: '9시간 00분', note: '사전 탐방 예약제 필수' },
      { name: '영실 ~ 윗세오름 ~ 어리목', distance: '8.4 km', duration: '4시간 00분', note: '병풍바위 설경 명소' }
    ],
    checklist: ['탐방 예약 QR코드', '보온 미드레이어 & 장갑', '충분한 식수 (1.5L 이상)', '선글라스 (설맹 예방)', '방풍 비니', '여분 양말']
  },
  {
    id: 'bukhansan',
    name: '북한산',
    peak: '백운대 (Baegundae)',
    region: '수도권',
    elevation: 836,
    difficulty: '중급',
    duration: '4시간 20분',
    distance: 7.8,
    temp: 5.2,
    featured: true,
    themes: ['암릉 산행', '일출 명소'],
    coordinates: '37.6589° N, 126.9779° E',
    image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1200&q=80',
    summary: '도심과 맞닿은 거대한 화강암 돔. 인수봉과 서울 스카이라인이 한눈에 펼쳐집니다.',
    elevationProfile: [
      { label: '백운탐방', alt: 180 },
      { label: '하루재', alt: 380 },
      { label: '백운산장', alt: 630 },
      { label: '위문', alt: 740 },
      { label: '백운대', alt: 836 }
    ],
    courses: [
      { name: '백운탐방지원센터 ~ 백운대 원점회귀', distance: '6.4 km', duration: '3시간 40분', note: '최단 인기 코스' },
      { name: '북한산성 ~ 대서문 ~ 백운대', distance: '8.8 km', duration: '4시간 40분', note: '완만한 계곡길 포함' }
    ],
    checklist: ['접지력 좋은 등산화 (릿지창 권장)', '암벽 와이어용 코팅 장갑', '무릎 보호대', '식수 1L', '바람막이']
  },
  {
    id: 'jirisan',
    name: '지리산',
    peak: '천왕봉 (Cheonwangbong)',
    region: '경상',
    elevation: 1915,
    difficulty: '상급',
    duration: '8시간 00분',
    distance: 11.4,
    temp: -1.5,
    featured: false,
    themes: ['일출 명소', '설산'],
    coordinates: '35.3369° N, 127.7306° E',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
    summary: '웅장한 백두대간의 종착지. 삼대가 덕을 쌓아야 볼 수 있다는 천왕봉 일출의 성지.',
    elevationProfile: [
      { label: '중산리', alt: 630 },
      { label: '칼바위', alt: 860 },
      { label: '로타리대피소', alt: 1340 },
      { label: '개선문', alt: 1710 },
      { label: '천왕봉', alt: 1915 }
    ],
    courses: [
      { name: '중산리 ~ 로타리대피소 ~ 천왕봉', distance: '10.8 km', duration: '7시간 30분', note: '체력 소모가 큰 정통 코스' },
      { name: '백무동 ~ 장터목 ~ 천왕봉', distance: '14.6 km', duration: '8시간 40분', note: '능선 조망 탁월' }
    ],
    checklist: ['고열량 행동식', '헤드랜턴 & 보조배터리', '방수 등산화', '체온 유지용 다운 재킷', '스틱']
  },
  {
    id: 'sobaeksan',
    name: '소백산',
    peak: '비로봉 (Birobong)',
    region: '충청',
    elevation: 1439,
    difficulty: '중급',
    duration: '5시간 20분',
    distance: 11.2,
    temp: 0.4,
    featured: false,
    themes: ['설산', '숲길 힐링'],
    coordinates: '36.9575° N, 128.4850° E',
    image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1200&q=80',
    summary: '부드러운 육산 능선 위로 펼쳐지는 상고대와 칼바람이 매력적인 겨울 산행의 백미.',
    elevationProfile: [
      { label: '삼가리', alt: 410 },
      { label: '비로사', alt: 580 },
      { label: '달밭골', alt: 820 },
      { label: '능선갈림길', alt: 1290 },
      { label: '비로봉', alt: 1439 }
    ],
    courses: [
      { name: '삼가주차장 ~ 비로봉 원점회귀', distance: '11.2 km', duration: '5시간 20분', note: '초보자도 도전 가능한 완만한 능선' },
      { name: '죽령 ~ 연화봉 ~ 비로봉', distance: '16.5 km', duration: '7시간 00분', note: '아름다운 능선 종주' }
    ],
    checklist: ['고글 또는 방풍 안경', '바라클라바/넥워머', '핫팩', '보온병 (따뜻한 물)', '아이젠']
  },
  {
    id: 'naejangsan',
    name: '내장산',
    peak: '신선봉 (Sinseonbong)',
    region: '전라',
    elevation: 763,
    difficulty: '초급',
    duration: '3시간 30분',
    distance: 6.2,
    temp: 8.6,
    featured: false,
    themes: ['숲길 힐링', '일출 명소'],
    coordinates: '35.4783° N, 126.8894° E',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
    summary: '단풍 터널과 부드러운 숲길, 아홉 봉우리가 병풍처럼 둘러싼 호남의 명산.',
    elevationProfile: [
      { label: '일주문', alt: 210 },
      { label: '내장사', alt: 260 },
      { label: '금선계곡', alt: 450 },
      { label: '까치봉갈림', alt: 640 },
      { label: '신선봉', alt: 763 }
    ],
    courses: [
      { name: '내장사 ~ 금선계곡 ~ 신선봉', distance: '6.2 km', duration: '3시간 30분', note: '가족 및 입문자 추천' },
      { name: '서래봉 ~ 불출봉 ~ 까치봉', distance: '9.5 km', duration: '5시간 10분', note: '암봉 능선 조망' }
    ],
    checklist: ['가벼운 트레킹화', '식수 500ml~1L', '모자 및 자외선 차단제', '구급 파우치']
  },
  {
    id: 'cheonggyesan',
    name: '청계산',
    peak: '매봉 (Maebong)',
    region: '수도권',
    elevation: 582,
    difficulty: '초급',
    duration: '2시간 40분',
    distance: 5.4,
    temp: 9.8,
    featured: false,
    themes: ['숲길 힐링'],
    coordinates: '37.4394° N, 127.0439° E',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    summary: '강남권 접근성이 뛰어난 피톤치드 가득한 숲길과 정돈된 데크 계단 코스.',
    elevationProfile: [
      { label: '원터골', alt: 110 },
      { label: '길마재', alt: 310 },
      { label: '헬기장', alt: 470 },
      { label: '옥녀봉갈림', alt: 510 },
      { label: '매봉', alt: 582 }
    ],
    courses: [
      { name: '원터골 ~ 깔딱고개 ~ 매봉', distance: '5.4 km', duration: '2시간 40분', note: '가벼운 주말 운동 최적' }
    ],
    checklist: ['통기성 좋은 기능성 티셔츠', '등산화 또는 트레일 러닝화', '생수 500ml', '손수건']
  }
];

export const SAFETY_GUIDES = [
  {
    season: '동절기 (12월 ~ 2월) · 설산 및 강풍 대비',
    items: [
      '해발 1,000m 이상은 평지보다 6~10°C 이상 낮으므로 3-Layer(베이스-미드-하드쉘) 착용 필수',
      '결빙 구간 대비 아이젠(체인젠 이상)과 스패츠를 배낭 상단에 즉시 꺼낼 수 있게 수납',
      '오후 4시 이전 하산 완료를 목표로 일출 산행 및 조기 하산 계획 수립',
      '배터리 방전을 막기 위해 스마트폰과 보조배터리는 체온이 닿는 안주머니에 보관'
    ]
  },
  {
    season: '춘계 / 해빙기 (3월 ~ 5월) · 낙석 및 일교차 주의',
    items: [
      '낮 기온이 올라가며 얼어 있던 바위와 지반이 녹아 낙석 위험이 급증하는 시기',
      '응달진 북사면 계곡부에는 4월까지 잔설과 빙판이 남아 있으므로 경아이젠 지참',
      '건조한 강풍으로 산불 위험이 높으므로 지정 탐방로 외 출입 및 화기 소지 엄금'
    ]
  },
  {
    season: '하계 (6월 ~ 8월) · 탈수 및 집중호우 경계',
    items: [
      '1시간당 250~500ml 수분 보충 및 염분·전해질 섭취로 열사병 예방',
      '국지성 호우 시 계곡 급류 횡단 금지 및 즉시 고지대로 대피',
      '낙뢰 예보 시 능선, 정상부, 고립된 큰 나무 아래를 피하고 자세를 낮출 것'
    ]
  },
  {
    season: '추계 (9월 ~ 11월) · 조기 일몰 및 저체온증 예방',
    items: [
      '단풍철 탐방객 증가로 정체 구간 발생, 여유 있는 하산 시간 배분 필요',
      '땀이 식는 하산길에 급격한 체온 저하가 오므로 얇은 경량 패딩·바람막이 필수 지참',
      '일몰 2시간 전 하산 시작 원칙 준수 및 비상용 헤드랜턴 상시 휴대'
    ]
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: '공룡능선 여명과 운해',
    location: '강원 · 설악산 1,708m',
    span: 'span-2-col span-2-row',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85'
  },
  {
    id: 'g2',
    title: '만년설 능선 트래버스',
    location: '제주 · 한라산 1,947m',
    span: '',
    image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'g3',
    title: '화강암 암릉의 빛',
    location: '서울 · 북한산 836m',
    span: '',
    image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'g4',
    title: '새벽 능선의 고요',
    location: '경상 · 지리산 1,915m',
    span: 'span-2-col',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'g5',
    title: '상고대 피어난 겨울 능선',
    location: '충청 · 소백산 1,439m',
    span: '',
    image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'g6',
    title: '깊은 숲속 트레일',
    location: '수도권 · 청계산 582m',
    span: '',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80'
  }
];
