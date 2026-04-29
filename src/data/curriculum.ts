export type NavItem = {
  label: string;
  href: string;
};

export type GoalStage = {
  step: string;
  title: string;
  items: string[];
};

export type RoadmapItem = {
  period: string;
  title: string;
  summary: string;
  focus: string[];
  deliverable: string;
  tone: 'blue' | 'teal' | 'yellow';
};

export type CurriculumStage = {
  period: string;
  title: string;
  topics: string[];
  practice: string;
};

export type PortfolioProject = {
  title: string;
  problem: string;
  data: string;
  methods: string;
  result: string;
  impact: string;
};

export type RoutineItem = {
  time: string;
  activity: string;
  outcome: string;
};

export const navItems: NavItem[] = [
  { label: '대상', href: '#target' },
  { label: '강점', href: '#advantage' },
  { label: '목표', href: '#goal' },
  { label: '로드맵', href: '#roadmap' },
  { label: '상세', href: '#curriculum' },
  { label: '포트폴리오', href: '#portfolio' },
  { label: 'AI 활용', href: '#ai' },
  { label: '루틴', href: '#routine' },
];

export const targetProfiles = [
  '전기공학 전공자',
  '한국전력공사 배전 전기원',
  '22.9kV 이하 배전설비 배전망 설계 및 공사감독 경험',
  '사내 데이터 분석가 전향 희망',
  'Python, SQL, 통계 초보자 기준',
];

export const advantages = [
  {
    title: '전기공학 지식',
    description:
      '전압, 전류, 부하, 보호협조, 설비 특성 같은 기본 개념을 이미 현업 언어로 이해하고 있습니다.',
  },
  {
    title: '배전설비 실무 이해',
    description:
      '전주, 개폐기, 변압기, 인입선, 배전선로 등 설비 데이터가 실제 현장에서 무엇을 의미하는지 압니다.',
  },
  {
    title: '공사감독 경험',
    description:
      '공정 지연, 재시공, 품질 이슈, 협력회사 관리 같은 운영 데이터를 업무 맥락으로 해석할 수 있습니다.',
  },
  {
    title: '현장 문제 정의 능력',
    description:
      '단순 집계가 아니라 정전, 고장, 민원, 부하, 교체 우선순위처럼 현장이 실제로 궁금해하는 질문을 만들 수 있습니다.',
  },
  {
    title: '사내 데이터 이해 가능성',
    description:
      '데이터 컬럼명 뒤에 있는 업무 흐름을 추론할 수 있어 분석 결과를 현업 보고서와 의사결정으로 연결하기 좋습니다.',
  },
];

export const goalStages: GoalStage[] = [
  {
    step: '1단계',
    title: '현업형 데이터 분석가',
    items: [
      'SQL, Python, Excel, Power BI로 업무 데이터를 분석',
      '고장, 공사, 민원, 부하 데이터를 리포트화',
    ],
  },
  {
    step: '2단계',
    title: '전력 데이터 전문 분석가',
    items: [
      '설비 고장 원인 분석',
      '정전 복구시간 분석',
      '부하 예측',
      '설비 교체 우선순위 산정',
    ],
  },
  {
    step: '3단계',
    title: 'AI 활용 전력 데이터 분석가',
    items: [
      'ChatGPT/Claude로 코드 작성, 보고서 초안, 분석 설계 자동화',
      '사내 민감 데이터는 익명화/가명화 후 사용',
    ],
  },
];

export const roadmapItems: RoadmapItem[] = [
  {
    period: '1개월차',
    title: '데이터 분석 개념, Excel, 데이터 사고방식',
    summary: '분석 흐름과 업무 질문을 데이터 문제로 바꾸는 기본기를 잡습니다.',
    focus: ['분석 프로세스', 'Excel 함수', '피벗테이블', '차트'],
    deliverable: '가상 배전 고장 데이터 월별/설비별 분석표',
    tone: 'blue',
  },
  {
    period: '2~3개월차',
    title: 'Python 기초, pandas, 데이터 정리',
    summary: 'Python 문법과 pandas로 CSV 데이터를 읽고 정리하는 방법을 익힙니다.',
    focus: ['변수/조건문/반복문', 'pandas', 'groupby', 'merge', '날짜 처리'],
    deliverable: '배전설비 고장 데이터 탐색 Notebook',
    tone: 'teal',
  },
  {
    period: '4개월차',
    title: 'SQL 기초, SELECT, JOIN, GROUP BY',
    summary: '업무 시스템 데이터를 조회한다는 관점으로 SQL 기본 문법을 훈련합니다.',
    focus: ['SELECT', 'JOIN', 'GROUP BY', 'CASE WHEN', '날짜 함수'],
    deliverable: '지역별 월별 고장 건수 SQL 쿼리 모음',
    tone: 'yellow',
  },
  {
    period: '5개월차',
    title: '통계 기초, 평균, 분산, 상관, 검정',
    summary: '분석 결과를 숫자로 설명하고 차이가 의미 있는지 판단하는 법을 배웁니다.',
    focus: ['기술통계', '이상치', '상관관계', '회귀분석', '가설검정'],
    deliverable: '설비연식과 고장률 관계 분석 리포트',
    tone: 'blue',
  },
  {
    period: '6개월차',
    title: '시각화, matplotlib, seaborn, Power BI',
    summary: '분석 결과를 보고서와 대시보드로 전달하는 표현 능력을 만듭니다.',
    focus: ['막대/선 그래프', '히트맵', 'Power Query', 'DAX', '지도 시각화'],
    deliverable: '배전설비 고장 Power BI 대시보드',
    tone: 'teal',
  },
  {
    period: '7개월차',
    title: '실무 분석 프로젝트, 배전 데이터 가상 분석',
    summary: '가상 데이터를 기반으로 현업형 분석 프로젝트를 처음부터 끝까지 수행합니다.',
    focus: ['문제 정의', '탐색 분석', '우선순위 기준', '보고서 작성'],
    deliverable: 'Notebook, 대시보드, PDF 보고서, 발표자료',
    tone: 'yellow',
  },
  {
    period: '8개월차',
    title: '머신러닝 기초, 회귀, 분류, 예측',
    summary: '예측 모델의 구조를 이해하고 현업 데이터에 적용 가능한 범위를 익힙니다.',
    focus: ['지도학습', '회귀/분류', '훈련/테스트', '과적합', 'RandomForest/XGBoost'],
    deliverable: '1년 내 설비 고장 발생 여부 예측 모델',
    tone: 'blue',
  },
  {
    period: '9개월차',
    title: '시계열 분석, 부하/고장/수요 예측',
    summary: '시간 흐름을 가진 전력 데이터를 분석하고 단기 예측을 실습합니다.',
    focus: ['추세', '계절성', '이동평균', '지연값', '자기상관'],
    deliverable: '다음날 또는 다음주 배전선로 최대부하 예측',
    tone: 'teal',
  },
  {
    period: '10개월차',
    title: '전력 데이터 특화, 설비, 고장, GIS, 자산관리',
    summary: '배전 도메인 지식을 분석 프레임으로 정리하고 공간 데이터까지 확장합니다.',
    focus: ['자산관리', '고장 원인', '공사감독', '민원', 'QGIS/GeoPandas/folium'],
    deliverable: '설비 교체 후보군 지도형 분석 초안',
    tone: 'yellow',
  },
  {
    period: '11개월차',
    title: '생성형 AI 활용, ChatGPT/Claude로 분석 자동화',
    summary: 'AI를 학습 보조, 코드 초안, 디버깅, 보고서 작성 도구로 안전하게 활용합니다.',
    focus: ['질문 설계', '코드 생성', '디버깅', '보고서 문장화', '보안 원칙'],
    deliverable: '익명화 데이터 기준 AI 분석 프롬프트 라이브러리',
    tone: 'blue',
  },
  {
    period: '12개월차',
    title: '포트폴리오 완성, 사내 전환용 결과물 제작',
    summary: '전환 면담과 사내 발표에서 보여줄 수 있는 결과물을 정리합니다.',
    focus: ['포트폴리오', '발표자료', '대시보드', '분석 보고서', '성과 스토리'],
    deliverable: '사내 전환용 발표자료와 GitHub 포트폴리오',
    tone: 'teal',
  },
];

export const curriculumStages: CurriculumStage[] = [
  {
    period: '1개월차',
    title: 'Excel과 데이터 분석 사고',
    topics: [
      '데이터 분석 흐름 이해',
      '문제 정의 → 데이터 수집 → 정리 → 탐색 → 시각화 → 인사이트 도출',
      'Excel 함수: SUM, AVERAGE, COUNTIF, SUMIF, IF, XLOOKUP',
      '피벗테이블과 차트',
    ],
    practice: '가상 배전 고장 데이터로 지역별/설비별/월별 고장 분석',
  },
  {
    period: '2~3개월차',
    title: 'Python과 pandas',
    topics: [
      'Google Colab 또는 Jupyter Notebook 사용',
      '변수, 조건문, 반복문, 함수',
      'pandas read_csv, head, info, describe',
      '필터링, groupby, merge, 날짜 처리',
    ],
    practice: '배전설비 고장 데이터 분석',
  },
  {
    period: '4개월차',
    title: 'SQL',
    topics: [
      'SELECT, WHERE, ORDER BY',
      'GROUP BY, HAVING',
      'JOIN',
      'CASE WHEN',
      '날짜 함수',
    ],
    practice: '지역별 월별 고장 건수, 업체별 재시공률, 설비연식별 고장률 조회',
  },
  {
    period: '5개월차',
    title: '통계 기초',
    topics: [
      '평균, 중앙값, 분산, 표준편차',
      '이상치',
      '상관관계',
      '회귀분석',
      '가설검정',
    ],
    practice: '설비연식과 고장률의 관계, 업체별 지연일수 차이 분석',
  },
  {
    period: '6개월차',
    title: '시각화와 Power BI',
    topics: [
      '막대그래프, 선그래프, 히스토그램, 박스플롯, 히트맵',
      'Power BI 데이터 연결',
      'Power Query',
      'DAX 기초',
      '슬라이서, 카드, 지도 시각화',
    ],
    practice: '배전설비 고장 대시보드 제작',
  },
  {
    period: '7개월차',
    title: '실무형 프로젝트',
    topics: [
      '최근 3년간 배전설비 고장 데이터 분석 가정',
      '고장 빈도 높은 설비, 지역, 시기, 원인 파악',
      '설비 교체 우선순위 기준 제안',
      '결과물: Jupyter Notebook, Power BI 대시보드, PDF 보고서, 발표자료',
    ],
    practice: '가상 데이터 기반 현업 분석 프로젝트 완주',
  },
  {
    period: '8개월차',
    title: '머신러닝 기초',
    topics: [
      '지도학습, 비지도학습',
      '회귀, 분류',
      '학습 데이터와 테스트 데이터',
      '과적합',
      'RandomForest, XGBoost',
    ],
    practice: '1년 내 설비 고장 발생 여부 예측',
  },
  {
    period: '9개월차',
    title: '시계열 분석',
    topics: ['추세, 계절성, 주기성', '이동평균', '지연값', '자기상관', '부하 예측'],
    practice: '다음날 또는 다음주 배전선로 최대부하 예측',
  },
  {
    period: '10개월차',
    title: '전력 데이터 특화',
    topics: [
      '설비 자산관리',
      '고장 원인 분석',
      '공사감독 데이터 분석',
      '민원 데이터 분석',
      'GIS 공간 분석',
      'QGIS, GeoPandas, folium',
    ],
    practice: '가상 설비·고장·공사 데이터를 연결한 전력 데이터 분석 설계',
  },
  {
    period: '11개월차',
    title: '생성형 AI 활용',
    topics: [
      'ChatGPT/Claude로 분석 질문 설계',
      'SQL/Python 코드 초안 생성',
      '오류 메시지 디버깅',
      '보고서 문장화',
      '대시보드 구성 제안',
      '민감 데이터 보안 원칙',
      '사내 데이터는 그대로 입력하지 않고 익명화/가명화',
    ],
    practice: '익명화된 예시 데이터로 AI 기반 분석 자동화 워크플로 만들기',
  },
  {
    period: '12개월차',
    title: '포트폴리오 완성',
    topics: [
      '배전설비 고장 분석',
      '공사감독 품질 분석',
      '정전 복구시간 분석',
      '배전선로 부하 예측',
      '설비 교체 우선순위 점수 모델',
      '사내 전환용 발표자료 작성',
    ],
    practice: '사내 전환 면담과 포트폴리오 제출을 위한 최종 결과물 정리',
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    title: '배전설비 고장 이력 기반 고위험 설비 유형 분석',
    problem: '어떤 설비 유형과 조건에서 고장이 반복되는지 파악합니다.',
    data: '가상 설비 마스터, 고장 이력, 설비연식, 기상 요약 데이터',
    methods: '피벗 분석, SQL 집계, pandas groupby, 고장률 비교, 시각화',
    result: '고위험 설비 유형별 분석 Notebook, Power BI 요약 대시보드',
    impact: '점검 우선순위와 예방정비 계획을 데이터로 설명할 수 있습니다.',
  },
  {
    title: '배전공사 지연 및 재시공 발생 요인 분석',
    problem: '공사 지연과 재시공이 어떤 조건에서 자주 발생하는지 찾습니다.',
    data: '가상 공사감독 일지, 공정 기간, 업체 구분, 재시공 여부 데이터',
    methods: '지연일수 분석, 업체/공정별 비교, 이상치 탐지, 가설검정',
    result: '지연 요인 분석 보고서, 재시공률 관리 지표',
    impact: '공사 품질관리와 협력회사 관리 기준을 개선하는 근거가 됩니다.',
  },
  {
    title: '정전 복구시간에 영향을 주는 요인 분석',
    problem: '정전 복구시간을 길게 만드는 요인을 데이터로 설명합니다.',
    data: '가상 정전 이력, 고장 원인, 출동 시간, 설비 유형, 날씨 요약 데이터',
    methods: '상관분석, 회귀분석, 박스플롯, 원인별 복구시간 비교',
    result: '복구시간 영향 요인 리포트, 개선 과제 후보 리스트',
    impact: '복구 프로세스 개선과 비상 대응 자원 배치에 활용할 수 있습니다.',
  },
  {
    title: '기온과 요일 데이터를 활용한 배전선로 최대부하 예측',
    problem: '기온, 요일, 계절에 따라 다음날 최대부하를 예측합니다.',
    data: '가상 선로별 부하, 기온, 요일, 공휴일, 계절 구분 데이터',
    methods: '시계열 전처리, 이동평균, 지연값, 회귀모델, 예측 오차 평가',
    result: '부하 예측 Notebook, 예측값/실측값 비교 그래프',
    impact: '계통 운영과 설비 증설 검토에 필요한 사전 판단 자료가 됩니다.',
  },
  {
    title: '배전설비 교체 우선순위 산정 모델 개발',
    problem: '예산과 인력이 제한된 상황에서 어떤 설비부터 교체할지 기준을 만듭니다.',
    data: '가상 설비연식, 고장횟수, 중요 부하 여부, 정전 영향도, 민원 이력 데이터',
    methods: '가중치 점수화, 표준화, 위험도 모델, Power BI 순위 대시보드',
    result: '교체 우선순위 점수 모델, 후보 설비 목록, 발표자료',
    impact: '현장 경험과 데이터 근거를 결합한 자산관리 의사결정을 지원합니다.',
  },
];

export const aiUseCases = [
  '공부 도구: 어려운 통계·SQL·Python 개념을 배전 업무 예시로 풀어 설명받기',
  '코딩 보조: pandas, SQL, 시각화 코드 초안을 만들고 직접 검증하기',
  '오류 해결: 에러 메시지를 해석하고 원인 후보와 수정 방향을 찾기',
  '보고서 작성: 분석 결과를 사내 보고서 문장으로 정리하기',
  '분석 설계: 문제 정의, 필요한 컬럼, 시각화 방식, 검증 방법을 점검하기',
];

export const aiWarnings = [
  '실제 고객 정보 입력 금지',
  '실제 설비 위치 좌표 입력 금지',
  '내부망 정보 입력 금지',
  '정전 이력 원본 입력 금지',
  '업체명 포함 민감 자료 입력 금지',
  '데이터는 익명화/가명화 후 사용',
  'AI가 만든 코드는 반드시 검증',
];

export const promptExample = `너는 전력회사 데이터 분석 전문가야. 나는 한국전력공사 배전 전기원이고 데이터 분석 초보자야.
가상 배전설비 고장 데이터로 지역별, 설비유형별, 월별 고장 패턴을 분석하려고 해.
민감 정보는 모두 익명화했고 실제 고객 정보, 실제 좌표, 내부망 정보는 포함하지 않았어.
분석 목표를 먼저 정리하고, 필요한 컬럼 예시, pandas 분석 순서, 시각화 아이디어, 보고서 목차를 제안해줘.
코드는 초보자가 이해할 수 있게 단계별 주석을 달아줘.`;

export const weekdayRoutine: RoutineItem[] = [
  { time: '20분', activity: '강의/책 학습', outcome: '개념 1개를 배전 업무 예시로 정리' },
  { time: '30분', activity: '코드 실습', outcome: 'SQL 또는 Python 예제 1개 실행' },
  { time: '10분', activity: '정리', outcome: '오늘 배운 점과 막힌 점 기록' },
];

export const weekendRoutine: RoutineItem[] = [
  { time: '1시간', activity: '복습', outcome: '평일 실습 코드 다시 실행' },
  { time: '1시간', activity: '프로젝트', outcome: '포트폴리오 데이터 분석 단계 진행' },
  { time: '30분', activity: 'AI 코드 리뷰', outcome: '오류, 개선점, 설명 보완 요청' },
  { time: '30분', activity: '노션/블로그 정리', outcome: '분석 과정과 결과를 문서화' },
];
