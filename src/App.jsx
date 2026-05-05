// App.jsx

import { useEffect, useMemo, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const initialProperties = [
  {
    id: 1,
    name: "가좌동 스카이 원룸",
    district: "가좌동",
    type: "원룸",
    deposit: 300,
    rent: 38,
    maintenance: 7,
    distance: 7,
    options: ["에어컨", "세탁기", "냉장고"],
    rating: 4.3,
    tags: ["통학 편리", "관리비 적당", "후기 많음"],
    reviews: [
      { id: 101, author: "계약서 인증 후기", rating: 4, certified: true, text: "학교까지 걸어서 가기 편하고 주변 편의점도 가까워요. 다만 밤에는 옆방 소음이 조금 있습니다." },
      { id: 102, author: "실거주 인증 후기", rating: 5, certified: true, text: "관리비가 크게 부담되지 않고 방 상태가 깔끔했습니다. 통학 시간이 짧아서 만족했습니다." },
      { id: 103, author: "일반 후기", rating: 4, certified: false, text: "채광이 괜찮고 옵션도 기본은 갖춰져 있습니다. 방음은 보통 수준입니다." },
    ],
  },
  {
    id: 2,
    name: "가좌동 캠퍼스 하우스",
    district: "가좌동",
    type: "원룸",
    deposit: 400,
    rent: 42,
    maintenance: 8,
    distance: 5,
    options: ["에어컨", "세탁기", "냉장고", "전자레인지", "책상"],
    rating: 4.6,
    tags: ["초근접", "옵션 우수", "인기 매물"],
    reviews: [
      { id: 201, author: "계약서 인증 후기", rating: 5, certified: true, text: "학교와 매우 가까워서 통학 스트레스가 적습니다. 옵션도 잘 갖춰져 있어 만족도가 높았습니다." },
      { id: 202, author: "실거주 인증 후기", rating: 4, certified: true, text: "주변 생활시설이 편하고 관리 상태도 좋았습니다. 월세는 조금 있지만 납득 가능한 수준입니다." },
      { id: 203, author: "실거주 인증 후기", rating: 5, certified: true, text: "분리수거 장소가 가까워서 생활이 편리했고 벌레 문제는 거의 없었습니다." },
    ],
  },
  {
    id: 3,
    name: "가좌동 라온빌",
    district: "가좌동",
    type: "오피스텔",
    deposit: 500,
    rent: 49,
    maintenance: 11,
    distance: 9,
    options: ["에어컨", "세탁기", "냉장고", "전자레인지"],
    rating: 4.1,
    tags: ["보안 좋음", "엘리베이터", "관리비 높음"],
    reviews: [
      { id: 301, author: "계약서 인증 후기", rating: 4, certified: true, text: "건물 보안이 좋고 엘리베이터가 편합니다. 대신 관리비가 조금 높게 느껴집니다." },
      { id: 302, author: "실거주 인증 후기", rating: 4, certified: true, text: "방음은 무난하고 옵션이 많아 처음 자취하는 학생에게 편합니다." },
      { id: 303, author: "일반 후기", rating: 4, certified: false, text: "주차 공간은 제한적이지만 치안과 관리 상태가 좋아 보였습니다." },
    ],
  },
  {
    id: 4,
    name: "가좌동 그린쉐어",
    district: "가좌동",
    type: "쉐어하우스",
    deposit: 150,
    rent: 29,
    maintenance: 9,
    distance: 10,
    options: ["에어컨", "세탁기", "냉장고", "책상"],
    rating: 3.9,
    tags: ["저렴한 월세", "공동공간", "초기비용 낮음"],
    reviews: [
      { id: 401, author: "실거주 인증 후기", rating: 4, certified: true, text: "월세가 저렴하고 공동공간이 깔끔합니다. 다만 생활 패턴이 맞지 않으면 소음이 신경 쓰일 수 있습니다." },
      { id: 402, author: "계약서 인증 후기", rating: 3, certified: true, text: "초기 비용이 낮은 점은 좋지만 냉장고와 세탁기 사용 시간이 겹치면 불편했습니다." },
      { id: 403, author: "일반 후기", rating: 4, certified: false, text: "혼자 사는 게 부담스러운 학생에게는 괜찮지만 방음은 약한 편입니다." },
    ],
  },
  {
    id: 5,
    name: "칠암동 리버 오피스텔",
    district: "칠암동",
    type: "오피스텔",
    deposit: 500,
    rent: 48,
    maintenance: 12,
    distance: 15,
    options: ["에어컨", "세탁기", "냉장고", "전자레인지"],
    rating: 4.1,
    tags: ["옵션 많음", "보안 좋음", "관리비 높음"],
    reviews: [
      { id: 501, author: "실거주 인증 후기", rating: 4, certified: true, text: "건물 보안이 좋고 엘리베이터가 편합니다. 대신 관리비가 조금 높게 느껴집니다." },
      { id: 502, author: "계약서 인증 후기", rating: 4, certified: true, text: "방음은 무난하고 옵션이 많아 처음 자취하는 학생에게 편합니다." },
      { id: 503, author: "일반 후기", rating: 3, certified: false, text: "주변 교통은 괜찮지만 학교까지는 조금 거리가 있습니다." },
    ],
  },
  {
    id: 6,
    name: "칠암동 메디컬 원룸",
    district: "칠암동",
    type: "원룸",
    deposit: 300,
    rent: 36,
    maintenance: 6,
    distance: 17,
    options: ["에어컨", "냉장고"],
    rating: 3.7,
    tags: ["저렴함", "옵션 적음", "조용함"],
    reviews: [
      { id: 601, author: "계약서 인증 후기", rating: 4, certified: true, text: "월세와 관리비가 저렴하고 주변이 조용합니다. 옵션은 적어서 생활용품을 따로 준비해야 합니다." },
      { id: 602, author: "실거주 인증 후기", rating: 3, certified: true, text: "겨울에 조금 춥고 난방비가 생각보다 나왔습니다. 시설은 오래된 편입니다." },
      { id: 603, author: "일반 후기", rating: 4, certified: false, text: "가격 대비 무난하지만 통학 시간이 짧지는 않습니다." },
    ],
  },
  {
    id: 7,
    name: "칠암동 세이프하우스",
    district: "칠암동",
    type: "투룸",
    deposit: 700,
    rent: 58,
    maintenance: 10,
    distance: 16,
    options: ["에어컨", "세탁기", "냉장고", "책상"],
    rating: 4.0,
    tags: ["넓은 공간", "공동거주 적합", "치안 좋음"],
    reviews: [
      { id: 701, author: "계약서 인증 후기", rating: 4, certified: true, text: "방이 넓어서 둘이 살기 좋습니다. 주변 치안이 괜찮고 밤에도 비교적 안전한 느낌입니다." },
      { id: 702, author: "실거주 인증 후기", rating: 4, certified: true, text: "관리비는 평균 수준이고 주방 공간이 넓습니다. 다만 학교와 거리가 있어 버스를 자주 탔습니다." },
      { id: 703, author: "일반 후기", rating: 4, certified: false, text: "방음이 나쁘지는 않지만 윗집 발소리가 가끔 들립니다." },
    ],
  },
  {
    id: 8,
    name: "호탄동 투룸 C",
    district: "호탄동",
    type: "투룸",
    deposit: 700,
    rent: 55,
    maintenance: 10,
    distance: 18,
    options: ["에어컨", "세탁기", "냉장고", "책상"],
    rating: 3.8,
    tags: ["넓은 공간", "거리 있음", "공동거주 적합"],
    reviews: [
      { id: 801, author: "실거주 인증 후기", rating: 4, certified: true, text: "방이 넓어서 둘이 살기 좋습니다. 다만 학교와 거리가 있어 버스를 자주 타야 합니다." },
      { id: 802, author: "계약서 인증 후기", rating: 3, certified: true, text: "겨울에 조금 춥고 난방비가 생각보다 나왔습니다. 공간은 넓어서 좋았습니다." },
      { id: 803, author: "일반 후기", rating: 4, certified: false, text: "주변이 조용하고 공간 활용이 좋습니다. 통학은 조금 불편합니다." },
    ],
  },
  {
    id: 9,
    name: "호탄동 햇살 원룸",
    district: "호탄동",
    type: "원룸",
    deposit: 250,
    rent: 34,
    maintenance: 7,
    distance: 20,
    options: ["에어컨", "세탁기", "냉장고"],
    rating: 3.5,
    tags: ["월세 저렴", "거리 있음", "채광 좋음"],
    reviews: [
      { id: 901, author: "계약서 인증 후기", rating: 4, certified: true, text: "채광이 좋고 월세가 저렴합니다. 하지만 학교까지 거리가 있어서 아침 시간이 빠듯했습니다." },
      { id: 902, author: "실거주 인증 후기", rating: 3, certified: true, text: "여름에 벌레가 가끔 나왔고 방충망 상태를 확인하는 것이 좋습니다." },
      { id: 903, author: "일반 후기", rating: 3, certified: false, text: "관리비는 낮지만 주변 편의시설은 가좌동보다 적은 편입니다." },
    ],
  },
  {
    id: 10,
    name: "상대동 가성비 원룸",
    district: "상대동",
    type: "원룸",
    deposit: 200,
    rent: 32,
    maintenance: 6,
    distance: 12,
    options: ["에어컨", "냉장고"],
    rating: 3.6,
    tags: ["저렴한 월세", "옵션 적음", "가성비"],
    reviews: [
      { id: 1001, author: "실거주 인증 후기", rating: 3, certified: true, text: "월세가 저렴한 점은 좋지만 방음이 약하고 벌레가 가끔 나왔습니다." },
      { id: 1002, author: "계약서 인증 후기", rating: 4, certified: true, text: "가격 대비 괜찮습니다. 다만 시설이 최신은 아니라 꼼꼼히 확인해야 합니다." },
      { id: 1003, author: "일반 후기", rating: 3, certified: false, text: "관리비는 낮지만 건물 관리 상태는 보통입니다." },
    ],
  },
  {
    id: 11,
    name: "상대동 프라임 오피스텔",
    district: "상대동",
    type: "오피스텔",
    deposit: 600,
    rent: 52,
    maintenance: 13,
    distance: 13,
    options: ["에어컨", "세탁기", "냉장고", "전자레인지", "책상"],
    rating: 4.2,
    tags: ["풀옵션", "보안 우수", "월 고정비 높음"],
    reviews: [
      { id: 1101, author: "계약서 인증 후기", rating: 4, certified: true, text: "풀옵션이라 입주가 편했고 보안이 좋아 만족했습니다. 월 고정비는 높은 편입니다." },
      { id: 1102, author: "실거주 인증 후기", rating: 4, certified: true, text: "건물 관리가 잘 되는 편이고 소음은 크지 않았습니다." },
      { id: 1103, author: "일반 후기", rating: 5, certified: false, text: "주변 편의시설과 교통이 괜찮아 생활하기 편리합니다." },
    ],
  },
  {
    id: 12,
    name: "평거동 조용한 투룸",
    district: "평거동",
    type: "투룸",
    deposit: 800,
    rent: 60,
    maintenance: 9,
    distance: 25,
    options: ["에어컨", "세탁기", "냉장고", "책상"],
    rating: 3.9,
    tags: ["조용함", "넓은 공간", "통학 거리 있음"],
    reviews: [
      { id: 1201, author: "계약서 인증 후기", rating: 4, certified: true, text: "주변이 조용하고 방이 넓어서 생활하기 좋았습니다. 학교까지 거리는 있는 편입니다." },
      { id: 1202, author: "실거주 인증 후기", rating: 4, certified: true, text: "분리수거와 주차는 편하지만 통학 시간은 길게 잡아야 합니다." },
      { id: 1203, author: "일반 후기", rating: 3, certified: false, text: "공간은 넓지만 늦은 시간 대중교통 이용은 조금 불편했습니다." },
    ],
  },
];

const navItems = [
  { id: "home", label: "홈" },
  { id: "explore", label: "매물 탐색" },
  { id: "compare", label: "비교/시각화" },
  { id: "review", label: "후기/AI 분석" },
  { id: "point", label: "포인트" },
  { id: "mypage", label: "마이페이지" },
];

const basicPreferenceOptions = ["에어컨", "세탁기", "냉장고", "전자레인지", "책상"];
const lifePreferenceOptions = ["방음 우수", "벌레 적음", "채광 좋음", "보안 우수", "분리수거 편리", "엘리베이터", "주차 가능", "조용한 환경", "풀옵션", "통학 편리"];
const positiveKeywords = ["가까워", "편리", "깔끔", "좋", "만족", "보안", "넓", "저렴", "옵션", "관리", "채광", "조용", "치안", "분리수거", "풀옵션"];
const warningKeywords = ["소음", "벌레", "춥", "관리비", "거리", "방음", "난방비", "시설", "부담", "불편", "오래", "주차", "방충망"];

function getPropertyText(property) {
  return [property.name, property.district, property.type, property.options.join(" "), property.tags.join(" "), property.reviews.map((review) => review.text).join(" ")].join(" ");
}

function matchLifeCondition(property, condition) {
  const text = getPropertyText(property);
  if (condition === "방음 우수") return text.includes("방음은 무난") || text.includes("소음은 크지") || text.includes("조용") || (!text.includes("방음이 약") && !text.includes("소음이 조금") && !text.includes("소음이 신경"));
  if (condition === "벌레 적음") return text.includes("벌레 문제는 거의 없") || (!text.includes("벌레") && !text.includes("방충망"));
  if (condition === "채광 좋음") return text.includes("채광");
  if (condition === "보안 우수") return text.includes("보안") || text.includes("치안");
  if (condition === "분리수거 편리") return text.includes("분리수거");
  if (condition === "엘리베이터") return text.includes("엘리베이터");
  if (condition === "주차 가능") return text.includes("주차");
  if (condition === "조용한 환경") return text.includes("조용");
  if (condition === "풀옵션") return text.includes("풀옵션") || property.options.length >= 5;
  if (condition === "통학 편리") return property.distance <= 10 || text.includes("통학 편리") || text.includes("가까워");
  return false;
}

function analyzeReviews(reviews) {
  const combinedText = reviews.map((review) => review.text).join(" ");
  const positive = [...new Set(positiveKeywords.filter((keyword) => combinedText.includes(keyword)))];
  const warning = [...new Set(warningKeywords.filter((keyword) => combinedText.includes(keyword)))];
  let summary = "전반적으로 기본 거주 만족도는 무난한 편입니다.";

  if (warning.length >= 4) summary = "주의 키워드가 반복적으로 나타납니다. 계약 전 방음, 벌레, 관리비, 난방, 거리 조건을 직접 확인해야 합니다.";
  else if (warning.length >= 2) summary = "일부 주의 키워드가 확인됩니다. 장점도 있지만 계약 전 세부 조건 확인이 필요합니다.";
  if (positive.length >= 5 && warning.length <= 2) summary = "긍정 키워드가 많이 나타납니다. 통학, 옵션, 관리 상태 측면에서 비교적 만족도가 높은 매물로 볼 수 있습니다.";

  return {
    positive: positive.length > 0 ? positive : ["긍정 키워드 적음"],
    warning: warning.length > 0 ? warning : ["특이 주의 키워드 없음"],
    summary,
  };
}

function buildRecommendation(property, preference) {
  let matchCount = 0;
  const reasons = [];

  if (preference.type === "전체" || property.type === preference.type) {
    matchCount += 2;
    reasons.push(`선호 매물 유형(${preference.type})과 잘 맞습니다.`);
  }
  if (property.rent <= Number(preference.maxRent)) {
    matchCount += 2;
    reasons.push(`월세가 ${preference.maxRent}만 원 이내입니다.`);
  }
  if (property.maintenance <= Number(preference.maxMaintenance)) {
    matchCount += 1;
    reasons.push(`관리비가 ${preference.maxMaintenance}만 원 이내입니다.`);
  }
  if (property.distance <= Number(preference.maxDistance)) {
    matchCount += 2;
    reasons.push(`학교까지 약 ${property.distance}분으로 통학 조건에 부합합니다.`);
  }

  const matchedOptions = preference.options.filter((option) => property.options.includes(option));
  if (matchedOptions.length > 0) {
    matchCount += matchedOptions.length;
    reasons.push(`필수 옵션 ${matchedOptions.join(", ")}이 포함되어 있습니다.`);
  }

  const matchedConditions = preference.conditions.filter((condition) => matchLifeCondition(property, condition));
  if (matchedConditions.length > 0) {
    matchCount += matchedConditions.length;
    reasons.push(`생활 조건 ${matchedConditions.join(", ")}에 가깝습니다.`);
  }

  return { property, matchCount, reasons };
}

function getRecommendedProperties(properties, preference) {
  if (!preference) return [];
  const recommendations = properties.map((property) => buildRecommendation(property, preference)).sort((a, b) => b.matchCount - a.matchCount || b.property.rating - a.property.rating);
  const matched = recommendations.filter((item) => item.matchCount > 0);
  return (matched.length > 0 ? matched : recommendations).slice(0, 5);
}

function MotionButton({ children, onClick, type = "button", variant = "primary", style, disabled = false }) {
  const [pressed, setPressed] = useState(false);
  const baseStyle = {
    ...styles.buttonBase,
    ...(variant === "primary" ? styles.primaryButton : {}),
    ...(variant === "dark" ? styles.darkButton : {}),
    ...(variant === "outline" ? styles.outlineButton : {}),
    ...(variant === "ghost" ? styles.ghostButton : {}),
    ...(variant === "selected" ? styles.selectedButton : {}),
    ...(disabled ? styles.disabledButton : {}),
    ...(pressed && !disabled ? styles.pressedButton : {}),
    ...style,
  };

  return (
    <button
      type={type}
      style={baseStyle}
      disabled={disabled}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

const STORAGE_KEYS = {
  accounts: "wolsega3jo_accounts",
  currentUserId: "wolsega3jo_current_user_id",
  userReviews: "wolsega3jo_user_reviews",
  unlockedAi: "wolsega3jo_unlocked_ai",
};

const defaultAccounts = [
  {
    userId: "test",
    password: "1234",
    nickname: "테스트사용자",
    university: "경상국립대학교",
    region: "가좌동",
    role: "user",
    points: 300,
    recommendationPreference: null,
  },
];

function readLocalStorage(key, fallbackValue) {
  if (typeof window === "undefined") return fallbackValue;

  try {
    const savedValue = window.localStorage.getItem(key);
    return savedValue ? JSON.parse(savedValue) : fallbackValue;
  } catch (error) {
    console.warn(`${key} 데이터를 불러오지 못했습니다. 기본값으로 실행합니다.`, error);
    return fallbackValue;
  }
}

function writeLocalStorage(key, value) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`${key} 데이터를 저장하지 못했습니다.`, error);
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [accounts, setAccounts] = useState(() => readLocalStorage(STORAGE_KEYS.accounts, defaultAccounts));
  const [currentUserId, setCurrentUserId] = useState(() => readLocalStorage(STORAGE_KEYS.currentUserId, null));
  const [authMode, setAuthMode] = useState(null);
  const [signupForm, setSignupForm] = useState({ userId: "", password: "", confirmPassword: "", nickname: "", university: "경상국립대학교", region: "가좌동" });
  const [loginForm, setLoginForm] = useState({ userId: "", password: "" });
  const [preferenceModalOpen, setPreferenceModalOpen] = useState(false);
  const [recommendForm, setRecommendForm] = useState({ type: "원룸", maxRent: 45, maxMaintenance: 10, maxDistance: 15, options: ["에어컨", "세탁기", "냉장고"], conditions: ["통학 편리", "방음 우수"] });

  const [selectedIds, setSelectedIds] = useState([1, 2, 3]);
  const [detailPropertyId, setDetailPropertyId] = useState(null);
  const [explorePage, setExplorePage] = useState(1);
  const [unlockedAi, setUnlockedAi] = useState(() => readLocalStorage(STORAGE_KEYS.unlockedAi, {}));
  const [visibleReviews, setVisibleReviews] = useState({});
  const [userReviews, setUserReviews] = useState(() => readLocalStorage(STORAGE_KEYS.userReviews, []));
  const [filters, setFilters] = useState({ district: "전체", type: "전체", maxRent: 65, maxTotal: 80, maxDistance: 30, options: [], search: "" });
  const [reviewForm, setReviewForm] = useState({ propertyId: 1, rating: 5, certified: true, text: "" });
  const [reviewSearch, setReviewSearch] = useState("");
  const [reviewListPage, setReviewListPage] = useState(1);
  const [aiAnalysisPage, setAiAnalysisPage] = useState(1);

  const currentUser = accounts.find((account) => account.userId === currentUserId) || null;

  useEffect(() => {
    writeLocalStorage(STORAGE_KEYS.accounts, accounts);
  }, [accounts]);

  useEffect(() => {
    writeLocalStorage(STORAGE_KEYS.currentUserId, currentUserId);
  }, [currentUserId]);

  useEffect(() => {
    writeLocalStorage(STORAGE_KEYS.userReviews, userReviews);
  }, [userReviews]);

  useEffect(() => {
    writeLocalStorage(STORAGE_KEYS.unlockedAi, unlockedAi);
  }, [unlockedAi]);

  useEffect(() => {
    if (currentUserId && !accounts.some((account) => account.userId === currentUserId)) {
      setCurrentUserId(null);
    }
  }, [accounts, currentUserId]);

  const properties = useMemo(() => {
    return initialProperties.map((property) => ({
      ...property,
      reviews: [...property.reviews, ...userReviews.filter((review) => review.propertyId === property.id)],
    }));
  }, [userReviews]);

  const allReviews = useMemo(() => properties.flatMap((property) => property.reviews), [properties]);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const totalCost = property.rent + property.maintenance;
      const matchDistrict = filters.district === "전체" || property.district === filters.district;
      const matchType = filters.type === "전체" || property.type === filters.type;
      const matchRent = property.rent <= Number(filters.maxRent);
      const matchTotal = totalCost <= Number(filters.maxTotal);
      const matchDistance = property.distance <= Number(filters.maxDistance);
      const matchOption = filters.options.length === 0 || filters.options.every((option) => property.options.includes(option));
      const keyword = filters.search.trim();
      const matchSearch = keyword === "" || property.name.includes(keyword) || property.district.includes(keyword) || property.type.includes(keyword);
      return matchDistrict && matchType && matchRent && matchTotal && matchDistance && matchOption && matchSearch;
    });
  }, [filters, properties]);

  const reviewSearchResults = useMemo(() => {
    const keyword = reviewSearch.trim().toLowerCase();

    if (keyword === "") return properties;

    return properties.filter((property) => {
      const reviewText = property.reviews.map((review) => review.text).join(" ");
      const targetText = [
        property.name,
        property.district,
        property.type,
        property.options.join(" "),
        property.tags.join(" "),
        reviewText,
      ]
        .join(" ")
        .toLowerCase();

      return targetText.includes(keyword);
    });
  }, [properties, reviewSearch]);

  const handleReviewSearchChange = (event) => {
    setReviewSearch(event.target.value);
    setReviewListPage(1);
    setAiAnalysisPage(1);
  };

  const resetReviewSearch = () => {
    setReviewSearch("");
    setReviewListPage(1);
    setAiAnalysisPage(1);
  };

  const selectedProperties = properties.filter((property) => selectedIds.includes(property.id));
  const detailProperty = properties.find((property) => property.id === detailPropertyId) || null;
  const exploreItemsPerPage = 4;
  const totalExplorePages = Math.max(1, Math.ceil(filteredProperties.length / exploreItemsPerPage));
  const pagedProperties = filteredProperties.slice((explorePage - 1) * exploreItemsPerPage, explorePage * exploreItemsPerPage);

  const chartData = {
    labels: selectedProperties.map((property) => property.name),
    datasets: [
      { label: "월세", data: selectedProperties.map((property) => property.rent), backgroundColor: "rgba(91, 108, 255, 0.75)" },
      { label: "관리비", data: selectedProperties.map((property) => property.maintenance), backgroundColor: "rgba(22, 196, 127, 0.75)" },
      { label: "월 고정비", data: selectedProperties.map((property) => property.rent + property.maintenance), backgroundColor: "rgba(255, 159, 67, 0.75)" },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { position: "bottom" }, title: { display: true, text: "선택 매물 월세·관리비·월 고정비 비교" } },
    scales: { y: { beginAtZero: true, title: { display: true, text: "금액 단위: 만 원" } } },
  };

  const updateCurrentUserPoints = (amount) => {
    setAccounts((prev) => prev.map((account) => (account.userId === currentUserId ? { ...account, points: account.points + amount } : account)));
  };

  const requireLogin = (message = "로그인 후 이용할 수 있습니다.") => {
    if (!currentUser) {
      alert(message);
      setAuthMode("login");
      return false;
    }
    return true;
  };

  const spendPoints = (amount) => {
    if (!requireLogin("로그인 후 포인트를 사용할 수 있습니다.")) return false;
    if (currentUser.points < amount) {
      alert("포인트가 부족합니다. 광고 시청 또는 포인트 구매를 먼저 진행하세요.");
      return false;
    }
    updateCurrentUserPoints(-amount);
    return true;
  };

  const handleSignup = (event) => {
    event.preventDefault();
    if (!signupForm.userId.trim() || !signupForm.password.trim() || !signupForm.nickname.trim()) {
      alert("아이디, 비밀번호, 닉네임을 모두 입력하세요.");
      return;
    }
    if (signupForm.password !== signupForm.confirmPassword) {
      alert("비밀번호와 비밀번호 확인이 일치하지 않습니다.");
      return;
    }
    if (accounts.some((account) => account.userId === signupForm.userId.trim())) {
      alert("이미 사용 중인 아이디입니다.");
      return;
    }

    const newAccount = {
      userId: signupForm.userId.trim(),
      password: signupForm.password,
      nickname: signupForm.nickname.trim(),
      university: signupForm.university,
      region: signupForm.region,
      role: "user",
      points: 100,
      recommendationPreference: null,
    };

    setAccounts((prev) => [...prev, newAccount]);
    setCurrentUserId(newAccount.userId);
    setCurrentPage("home");
    setAuthMode(null);
    setPreferenceModalOpen(true);
    setSignupForm({ userId: "", password: "", confirmPassword: "", nickname: "", university: "경상국립대학교", region: "가좌동" });
    alert("회원가입이 완료되었습니다. 가입 보상 100P가 지급되었습니다.");
  };

  const handleLogin = (event) => {
    event.preventDefault();
    const targetAccount = accounts.find((account) => account.userId === loginForm.userId.trim() && account.password === loginForm.password);
    if (!targetAccount) {
      alert("아이디 또는 비밀번호가 일치하지 않습니다.");
      return;
    }
    setCurrentUserId(targetAccount.userId);
    setAuthMode(null);
    setLoginForm({ userId: "", password: "" });
  };

  const handleLogout = () => setCurrentUserId(null);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
    setExplorePage(1);
  };

  const toggleFilterOption = (option) => {
    setFilters((prev) => ({ ...prev, options: prev.options.includes(option) ? prev.options.filter((item) => item !== option) : [...prev.options, option] }));
    setExplorePage(1);
  };

  const toggleRecommendOption = (field, value) => {
    setRecommendForm((prev) => ({ ...prev, [field]: prev[field].includes(value) ? prev[field].filter((item) => item !== value) : [...prev[field], value] }));
  };

  const saveRecommendationPreference = () => {
    if (!requireLogin("로그인 후 맞춤 추천 조건을 저장할 수 있습니다.")) return;
    setAccounts((prev) => prev.map((account) => (account.userId === currentUserId ? { ...account, recommendationPreference: { ...recommendForm } } : account)));
    setPreferenceModalOpen(false);
    setCurrentPage("mypage");
    alert("맞춤 추천 조건이 저장되었습니다. 마이페이지에서 추천 매물을 확인하세요.");
  };

  const toggleCompare = (propertyId) => {
    setSelectedIds((prev) => {
      if (prev.includes(propertyId)) return prev.filter((id) => id !== propertyId);
      if (prev.length >= 3) {
        alert("비교 매물은 최대 3개까지 선택됩니다. 가장 먼저 선택한 매물이 자동으로 제외됩니다.");
        return [...prev.slice(1), propertyId];
      }
      return [...prev, propertyId];
    });
  };

  const watchAd = () => {
    if (!requireLogin("로그인 후 포인트를 적립할 수 있습니다.")) return;
    updateCurrentUserPoints(30);
    alert("광고 시청 보상 30P가 적립되었습니다.");
  };

  const buyPoints = () => {
    if (!requireLogin("로그인 후 포인트를 구매할 수 있습니다.")) return;
    updateCurrentUserPoints(300);
    alert("체험용 포인트 300P가 충전되었습니다.");
  };

  const unlockAiAnalysis = (propertyId) => {
    if (unlockedAi[propertyId]) return;
    if (!spendPoints(50)) return;
    setUnlockedAi((prev) => ({ ...prev, [propertyId]: true }));
  };

  const openDetailedReviews = (propertyId) => {
    if (visibleReviews[propertyId]) {
      setVisibleReviews((prev) => ({ ...prev, [propertyId]: false }));
      return;
    }
    if (!spendPoints(20)) return;
    setVisibleReviews((prev) => ({ ...prev, [propertyId]: true }));
  };

  const submitReview = (event) => {
    event.preventDefault();
    if (!requireLogin("로그인 후 후기를 작성할 수 있습니다.")) return;
    if (reviewForm.text.trim().length < 10) {
      alert("후기는 최소 10자 이상 입력하세요.");
      return;
    }

    const newReview = {
      id: Date.now(),
      propertyId: Number(reviewForm.propertyId),
      author: reviewForm.certified ? "계약서 인증 후기" : "일반 후기",
      rating: Number(reviewForm.rating),
      certified: reviewForm.certified,
      text: reviewForm.text.trim(),
    };

    setUserReviews((prev) => [...prev, newReview]);
    updateCurrentUserPoints(80);
    setReviewForm({ propertyId: Number(reviewForm.propertyId), rating: 5, certified: true, text: "" });
    alert("후기가 등록되었습니다. 후기 작성 보상으로 80P가 적립되었습니다.");
  };

  const renderPage = () => {
    if (currentPage === "home") return HomePage();
    if (currentPage === "explore") return ExplorePage();
    if (currentPage === "compare") return ComparePage();
    if (currentPage === "review") return ReviewPage();
    if (currentPage === "point") return PointPage();
    if (currentPage === "mypage") return MyPage();
    return HomePage();
  };

  function HomePage() {
    return (
      <>
        <section style={styles.hero}>
          <div style={styles.heroText}>
            <p style={styles.heroEyebrow}>대학생 주거 비교 서비스</p>
            <h2 style={styles.heroTitle}>내 조건에 맞는 집,<br />후기까지 비교하세요.</h2>
            <p style={styles.heroDescription}>월세·관리비·통학 시간·실거주 후기를 한곳에서 확인하고, AI가 소음, 벌레, 관리비 같은 주의 키워드를 정리해드립니다.</p>
            <div style={styles.heroButtons}>
              <MotionButton variant="dark" onClick={() => setCurrentPage("explore")}>매물 보러가기</MotionButton>
              <MotionButton variant="outline" style={styles.whiteOutlineButton} onClick={() => setAuthMode("signup")}>회원가입</MotionButton>
              <MotionButton variant="outline" style={styles.whiteOutlineButton} onClick={() => setAuthMode("login")}>로그인</MotionButton>
            </div>
          </div>
          <div style={styles.heroCard}>
            <h3 style={styles.cardTitle}>주요 기능</h3>
            <ul style={styles.cleanList}>
              <li>매물 조건 필터링</li>
              <li>월세·관리비·월 고정비 비교</li>
              <li>실사용 후기 확인</li>
              <li>AI 후기 키워드 분석</li>
              <li>맞춤 매물 추천</li>
            </ul>
          </div>
        </section>

        <section style={styles.metricGrid}>
          <MetricCard title="등록 매물" value={`${properties.length}개`} description="가좌동·칠암동·호탄동·상대동·평거동" />
          <MetricCard title="누적 후기" value={`${allReviews.length}개`} description="계약서 인증 후기와 일반 후기 포함" />
          <MetricCard title="비교 가능 매물" value="최대 3개" description="비교표와 차트 시각화 연동" />
          <MetricCard title="회원가입 보상" value="100P" description="가입 완료 시 포인트 지급" />
        </section>
      </>
    );
  }

  function ExplorePage() {
    return (
      <>
        <section style={styles.panel}>
          <div style={styles.sectionHeader}>
            <SectionTitle eyebrow="FILTER" title="매물 탐색" />
            <p style={styles.resultCount}>검색 결과 {filteredProperties.length}개</p>
          </div>

          <div style={styles.filterGrid}>
            <label style={styles.label}>지역/매물명 검색<input style={styles.input} name="search" value={filters.search} onChange={handleFilterChange} placeholder="예: 가좌동, 원룸" /></label>
            <label style={styles.label}>지역<select style={styles.input} name="district" value={filters.district} onChange={handleFilterChange}><option>전체</option><option>가좌동</option><option>칠암동</option><option>호탄동</option><option>상대동</option><option>평거동</option></select></label>
            <label style={styles.label}>매물 유형<select style={styles.input} name="type" value={filters.type} onChange={handleFilterChange}><option>전체</option><option>원룸</option><option>오피스텔</option><option>투룸</option><option>쉐어하우스</option></select></label>
            <label style={styles.label}>최대 월세: {filters.maxRent}만 원<input style={styles.range} type="range" name="maxRent" min="20" max="70" value={filters.maxRent} onChange={handleFilterChange} /></label>
            <label style={styles.label}>최대 월 고정비: {filters.maxTotal}만 원<input style={styles.range} type="range" name="maxTotal" min="30" max="90" value={filters.maxTotal} onChange={handleFilterChange} /></label>
            <label style={styles.label}>최대 통학 거리: {filters.maxDistance}분<input style={styles.range} type="range" name="maxDistance" min="5" max="30" value={filters.maxDistance} onChange={handleFilterChange} /></label>
            <div style={{ ...styles.label, gridColumn: "1 / -1" }}>
              필수 옵션
              <div style={styles.checkboxGrid}>{basicPreferenceOptions.map((option) => <button key={option} type="button" style={filters.options.includes(option) ? styles.checkedPill : styles.uncheckedPill} onClick={() => toggleFilterOption(option)}>{option}</button>)}</div>
            </div>
          </div>
        </section>

        <section style={styles.propertyGrid}>{pagedProperties.map((property) => <PropertyCard key={property.id} property={property} />)}</section>

        <div style={styles.paginationWrap}>
          <MotionButton variant="ghost" disabled={explorePage === 1} onClick={() => setExplorePage((prev) => Math.max(1, prev - 1))}>&lt;</MotionButton>
          {Array.from({ length: totalExplorePages }, (_, index) => index + 1).map((page) => <MotionButton key={page} variant={explorePage === page ? "selected" : "ghost"} onClick={() => setExplorePage(page)}>{page}</MotionButton>)}
          <MotionButton variant="ghost" disabled={explorePage === totalExplorePages} onClick={() => setExplorePage((prev) => Math.min(totalExplorePages, prev + 1))}>&gt;</MotionButton>
        </div>
      </>
    );
  }

  function ComparePage() {
    return (
      <>
        <section style={styles.panel}>
          <div style={styles.sectionHeader}><SectionTitle eyebrow="CHART" title="비교/시각화" /><p style={styles.resultCount}>선택 매물 {selectedProperties.length}개 / 최대 3개</p></div>
          {selectedProperties.length > 0 ? <div style={styles.chartBox}><Bar data={chartData} options={chartOptions} /></div> : <p style={styles.emptyText}>비교할 매물을 매물 탐색 화면에서 선택하세요.</p>}
        </section>

        <section style={styles.panel}>
          <SectionTitle eyebrow="COMPARE TABLE" title="선택 매물 비교표" />
          <div style={styles.tableWrap}><table style={styles.table}><thead><tr><th style={styles.th}>매물명</th><th style={styles.th}>지역</th><th style={styles.th}>유형</th><th style={styles.th}>보증금</th><th style={styles.th}>월세</th><th style={styles.th}>관리비</th><th style={styles.th}>월 고정비</th><th style={styles.th}>통학</th><th style={styles.th}>후기 수</th></tr></thead><tbody>{selectedProperties.map((property) => <tr key={property.id}><td style={styles.td}>{property.name}</td><td style={styles.td}>{property.district}</td><td style={styles.td}>{property.type}</td><td style={styles.td}>{property.deposit}만</td><td style={styles.td}>{property.rent}만</td><td style={styles.td}>{property.maintenance}만</td><td style={styles.td}>{property.rent + property.maintenance}만</td><td style={styles.td}>{property.distance}분</td><td style={styles.td}>{property.reviews.length}개</td></tr>)}</tbody></table></div>
        </section>
      </>
    );
  }

  function ReviewPage() {
    const reviewItemsPerPage = 2;
    const aiItemsPerPage = 2;

    const totalReviewListPages = Math.max(
      1,
      Math.ceil(reviewSearchResults.length / reviewItemsPerPage)
    );

    const totalAiAnalysisPages = Math.max(
      1,
      Math.ceil(reviewSearchResults.length / aiItemsPerPage)
    );

    const pagedReviewProperties = reviewSearchResults.slice(
      (reviewListPage - 1) * reviewItemsPerPage,
      reviewListPage * reviewItemsPerPage
    );

    const pagedAiProperties = reviewSearchResults.slice(
      (aiAnalysisPage - 1) * aiItemsPerPage,
      aiAnalysisPage * aiItemsPerPage
    );

    return (
      <>
        <section style={styles.panel}>
          <div style={styles.sectionHeader}>
            <SectionTitle eyebrow="SEARCH" title="후기/AI 분석 검색" />
            <p style={styles.resultCount}>검색 결과 {reviewSearchResults.length}개</p>
          </div>

          <div style={styles.reviewSearchBox}>
            <input
              style={styles.reviewSearchInput}
              value={reviewSearch}
              onChange={handleReviewSearchChange}
              placeholder="매물명, 지역, 유형, 후기 키워드 검색 예: 벌레, 방음, 가좌동, 오피스텔"
            />
            <MotionButton variant="outline" onClick={resetReviewSearch}>
              초기화
            </MotionButton>
          </div>

          <p style={styles.searchHelpText}>
            검색어를 입력하면 아래의 실사용 후기와 AI 분석 카드가 같은 기준으로 바로 필터링됩니다.
          </p>
        </section>

        <section style={styles.panel}>
          <div style={styles.sectionHeader}>
            <SectionTitle eyebrow="REVIEW" title="실사용 후기 등록" />
            <p style={styles.resultCount}>작성 보상 +80P</p>
          </div>

          <form style={styles.reviewForm} onSubmit={submitReview}>
            <label style={styles.label}>
              후기 작성 매물
              <select
                style={styles.input}
                value={reviewForm.propertyId}
                onChange={(event) =>
                  setReviewForm((prev) => ({
                    ...prev,
                    propertyId: Number(event.target.value),
                  }))
                }
              >
                {properties.map((property) => (
                  <option key={property.id} value={property.id}>
                    {property.name}
                  </option>
                ))}
              </select>
            </label>

            <label style={styles.label}>
              별점
              <select
                style={styles.input}
                value={reviewForm.rating}
                onChange={(event) =>
                  setReviewForm((prev) => ({
                    ...prev,
                    rating: Number(event.target.value),
                  }))
                }
              >
                <option value={5}>5점</option>
                <option value={4}>4점</option>
                <option value={3}>3점</option>
                <option value={2}>2점</option>
                <option value={1}>1점</option>
              </select>
            </label>

            <label style={styles.checkLabel}>
              <input
                type="checkbox"
                checked={reviewForm.certified}
                onChange={(event) =>
                  setReviewForm((prev) => ({
                    ...prev,
                    certified: event.target.checked,
                  }))
                }
              />
              계약서 인증 후기
            </label>

            <label style={{ ...styles.label, gridColumn: "1 / -1" }}>
              실거주 후기 내용
              <textarea
                style={styles.textarea}
                value={reviewForm.text}
                onChange={(event) =>
                  setReviewForm((prev) => ({
                    ...prev,
                    text: event.target.value,
                  }))
                }
                placeholder="예: 통학은 편했지만 밤에 소음이 있었습니다. 관리비는 평균적인 수준이었습니다."
              />
            </label>

            <MotionButton
              type="submit"
              variant="primary"
              style={{ gridColumn: "1 / -1" }}
            >
              후기 등록하고 +80P 받기
            </MotionButton>
          </form>
        </section>

        <section style={styles.panel}>
          <div style={styles.sectionHeader}>
            <SectionTitle eyebrow="REAL REVIEWS" title="실사용 후기 모아보기" />
            <p style={styles.resultCount}>
              전체 {reviewSearchResults.length}개 중 {reviewListPage}페이지
            </p>
          </div>

          {pagedReviewProperties.length === 0 ? (
            <div style={styles.emptyResultBox}>
              <p style={styles.emptyText}>검색 조건에 맞는 후기가 없습니다.</p>
            </div>
          ) : (
            <>
              <div style={styles.reviewListGrid}>
                {pagedReviewProperties.map((property) => (
                  <article key={property.id} style={styles.reviewListCard}>
                    <div style={styles.cardTop}>
                      <div>
                        <p style={styles.location}>{property.district}</p>
                        <h3 style={styles.propertyNameSmall}>{property.name}</h3>
                      </div>
                      <span style={styles.rating}>{property.reviews.length}개</span>
                    </div>

                    <div style={styles.reviewListBody}>
                      {property.reviews.map((review) => (
                        <div key={review.id} style={styles.reviewPreviewItem}>
                          <div style={styles.reviewPreviewHeader}>
                            <strong>★ {review.rating}</strong>
                            <span
                              style={
                                review.certified
                                  ? styles.certifiedBadge
                                  : styles.normalBadge
                              }
                            >
                              {review.certified ? "계약서 인증" : "일반 후기"}
                            </span>
                          </div>
                          <p style={styles.reviewPreviewText}>{review.text}</p>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div style={styles.paginationWrap}>
                <MotionButton
                  variant="ghost"
                  disabled={reviewListPage === 1}
                  onClick={() =>
                    setReviewListPage((prev) => Math.max(1, prev - 1))
                  }
                >
                  &lt;
                </MotionButton>

                {Array.from(
                  { length: totalReviewListPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <MotionButton
                    key={page}
                    variant={reviewListPage === page ? "selected" : "ghost"}
                    onClick={() => setReviewListPage(page)}
                  >
                    {page}
                  </MotionButton>
                ))}

                <MotionButton
                  variant="ghost"
                  disabled={reviewListPage === totalReviewListPages}
                  onClick={() =>
                    setReviewListPage((prev) =>
                      Math.min(totalReviewListPages, prev + 1)
                    )
                  }
                >
                  &gt;
                </MotionButton>
              </div>
            </>
          )}
        </section>

        <section style={styles.panel}>
          <div style={styles.sectionHeader}>
            <SectionTitle eyebrow="AI REVIEW ANALYSIS" title="AI 후기 분석" />
            <p style={styles.resultCount}>
              전체 {reviewSearchResults.length}개 중 {aiAnalysisPage}페이지
            </p>
          </div>

          {pagedAiProperties.length === 0 ? (
            <div style={styles.emptyResultBox}>
              <p style={styles.emptyText}>검색 조건에 맞는 AI 분석 결과가 없습니다.</p>
            </div>
          ) : (
            <>
              <div style={styles.aiGrid}>
                {pagedAiProperties.map((property) => {
                  const analysis = analyzeReviews(property.reviews);

                  return (
                    <article key={property.id} style={styles.aiCard}>
                      <div style={styles.cardTop}>
                        <div>
                          <p style={styles.location}>{property.district}</p>
                          <h3 style={styles.propertyNameSmall}>{property.name}</h3>
                        </div>
                        <span style={styles.rating}>★ {property.rating}</span>
                      </div>

                      {unlockedAi[property.id] ? (
                        <>
                          <p style={styles.aiSummary}>{analysis.summary}</p>

                          <p style={styles.keywordTitle}>긍정 키워드</p>
                          <TagList items={analysis.positive} type="good" />

                          <p style={styles.keywordTitle}>주의 키워드</p>
                          <TagList items={analysis.warning} type="warning" />
                        </>
                      ) : (
                        <div style={styles.lockBox}>
                          <p style={styles.emptyText}>
                            AI 분석 결과는 포인트 사용 후 열람할 수 있습니다.
                          </p>
                          <MotionButton
                            variant="primary"
                            onClick={() => unlockAiAnalysis(property.id)}
                          >
                            AI 분석 보기 -50P
                          </MotionButton>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              <div style={styles.paginationWrap}>
                <MotionButton
                  variant="ghost"
                  disabled={aiAnalysisPage === 1}
                  onClick={() =>
                    setAiAnalysisPage((prev) => Math.max(1, prev - 1))
                  }
                >
                  &lt;
                </MotionButton>

                {Array.from(
                  { length: totalAiAnalysisPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <MotionButton
                    key={page}
                    variant={aiAnalysisPage === page ? "selected" : "ghost"}
                    onClick={() => setAiAnalysisPage(page)}
                  >
                    {page}
                  </MotionButton>
                ))}

                <MotionButton
                  variant="ghost"
                  disabled={aiAnalysisPage === totalAiAnalysisPages}
                  onClick={() =>
                    setAiAnalysisPage((prev) =>
                      Math.min(totalAiAnalysisPages, prev + 1)
                    )
                  }
                >
                  &gt;
                </MotionButton>
              </div>
            </>
          )}
        </section>
      </>
    );
  }


  function PointPage() {
    return (
      <>
        <section style={styles.panel}>
          <SectionTitle eyebrow="POINT" title="포인트 적립·사용 안내" />
          <div style={styles.pointActionGrid}>
            <ActionCard title="회원가입 보상" description="신규 회원가입 완료 시 100P가 지급됩니다." buttonText="회원가입하기" onClick={() => setAuthMode("signup")} />
            <ActionCard title="광고 시청 보상" description="광고를 시청하면 30P가 적립됩니다." buttonText="광고 시청 +30P" onClick={watchAd} />
            <ActionCard title="후기 작성 보상" description="실거주 후기를 등록하면 80P가 적립됩니다." buttonText="후기 작성하기" onClick={() => setCurrentPage("review")} />
            <ActionCard title="포인트 구매" description="현재는 체험용으로 300P를 충전합니다." buttonText="포인트 구매 +300P" onClick={buyPoints} />
          </div>
        </section>

        <section style={styles.panel}>
          <SectionTitle eyebrow="POINT RULE" title="포인트 기준" />
          <div style={styles.tableWrap}><table style={styles.table}><thead><tr><th style={styles.th}>사용자 행동</th><th style={styles.th}>포인트 변화</th><th style={styles.th}>목적</th></tr></thead><tbody>{[["회원가입", "+100P", "초기 이용 유도"], ["광고 시청", "+30P", "광고 수익모델과 사용자 보상 연결"], ["후기 작성", "+80P", "실사용 후기 데이터 확보"], ["상세 후기 열람", "-20P", "후기 데이터 가치화"], ["AI 후기 분석 열람", "-50P", "분석 기능 유료화 구조"], ["포인트 구매", "+300P", "추후 결제 수익모델 확장"]].map(([action, point, purpose]) => <tr key={action}><td style={styles.td}>{action}</td><td style={styles.td}>{point}</td><td style={styles.td}>{purpose}</td></tr>)}</tbody></table></div>
        </section>
      </>
    );
  }

  function MyPage() {
    if (!currentUser) {
      return <section style={styles.panel}><SectionTitle eyebrow="MY PAGE" title="마이페이지" /><p style={styles.emptyText}>로그인 후 내 맞춤 추천 매물과 포인트 정보를 확인할 수 있습니다.</p><MotionButton variant="dark" onClick={() => setAuthMode("login")}>로그인하기</MotionButton></section>;
    }

    const preference = currentUser.recommendationPreference;
    const recommendations = getRecommendedProperties(properties, preference);

    return (
      <>
        <section style={styles.panel}>
          <div style={styles.sectionHeader}><SectionTitle eyebrow="MY PAGE" title="마이페이지" /><MotionButton variant="primary" onClick={() => setPreferenceModalOpen(true)}>맞춤 추천 조건 설정</MotionButton></div>
          <div style={styles.myInfoGrid}>
            <MetricCard title="닉네임" value={currentUser.nickname} description={currentUser.university} />
            <MetricCard title="보유 포인트" value={`${currentUser.points}P`} description="후기 열람·AI 분석에 사용 가능" />
            <MetricCard title="관심 지역" value={currentUser.region} description="회원가입 시 선택한 거주 희망 지역" />
            <MetricCard title="추천 조건" value={preference ? "설정 완료" : "미설정"} description={preference ? "맞춤 매물을 추천 중입니다." : "조건 설정 후 추천을 확인하세요."} />
          </div>
        </section>

        <section style={styles.panel}>
          <div style={styles.sectionHeader}><SectionTitle eyebrow="AI RECOMMENDATION" title="나에게 맞는 추천 매물" /><p style={styles.resultCount}>{recommendations.length > 0 ? `추천 ${recommendations.length}개` : "조건 미설정"}</p></div>
          {!preference ? <div style={styles.recommendEmptyBox}><h3 style={styles.cardTitle}>아직 맞춤 추천 조건이 없습니다.</h3><p style={styles.emptyText}>원하는 매물 유형, 예산, 옵션, 통학 시간, 생활 조건을 입력하면 조건에 가까운 매물을 추천합니다.</p><MotionButton variant="primary" onClick={() => setPreferenceModalOpen(true)}>맞춤 추천 조건 입력하기</MotionButton></div> : <><div style={styles.preferenceSummary}><span>유형: {preference.type}</span><span>월세: {preference.maxRent}만 원 이하</span><span>관리비: {preference.maxMaintenance}만 원 이하</span><span>통학: {preference.maxDistance}분 이내</span><span>옵션: {preference.options.length > 0 ? preference.options.join(", ") : "선택 없음"}</span><span>생활 조건: {preference.conditions.length > 0 ? preference.conditions.join(", ") : "선택 없음"}</span></div><div style={styles.recommendGrid}>{recommendations.map(({ property, reasons }) => <article key={property.id} style={styles.recommendCard}><div style={styles.cardTop}><div><p style={styles.location}>{property.district}</p><h3 style={styles.propertyNameSmall}>{property.name}</h3></div><span style={styles.rating}>★ {property.rating}</span></div><div style={styles.detailInfoGrid}><PriceItem label="월세" value={`${property.rent}만`} /><PriceItem label="관리비" value={`${property.maintenance}만`} /><PriceItem label="월 고정비" value={`${property.rent + property.maintenance}만`} /><PriceItem label="통학" value={`${property.distance}분`} /></div><p style={styles.keywordTitle}>추천 이유</p><ul style={styles.reasonList}>{(reasons.length > 0 ? reasons.slice(0, 4) : ["입력한 조건과 가장 가까운 매물입니다."]).map((reason) => <li key={reason}>{reason}</li>)}</ul><div style={styles.buttonRow}><MotionButton variant={selectedIds.includes(property.id) ? "selected" : "outline"} style={{ flex: 1 }} onClick={() => toggleCompare(property.id)}>{selectedIds.includes(property.id) ? "비교 선택됨" : "비교에 추가"}</MotionButton><MotionButton variant="dark" style={{ flex: 1 }} onClick={() => setDetailPropertyId(property.id)}>상세 보기</MotionButton></div></article>)}</div></>}
        </section>
      </>
    );
  }

  function PropertyCard({ property }) {
    const totalCost = property.rent + property.maintenance;
    const isSelected = selectedIds.includes(property.id);
    return (
      <article style={styles.propertyCard}>
        <div style={styles.cardTop}><div><p style={styles.location}>{property.district}</p><h3 style={styles.propertyName}>{property.name}</h3></div><span style={styles.rating}>★ {property.rating}</span></div>
        <div style={styles.priceBox}><PriceItem label="보증금" value={`${property.deposit}만`} /><PriceItem label="월세" value={`${property.rent}만`} /><PriceItem label="관리비" value={`${property.maintenance}만`} /><PriceItem label="월 고정비" value={`${totalCost}만`} /></div>
        <p style={styles.meta}>유형: {property.type} · 통학 {property.distance}분 · 후기 {property.reviews.length}개</p>
        <TagList items={property.tags} />
        <p style={styles.optionText}>옵션: {property.options.join(", ")}</p>
        <div style={styles.buttonRow}>
          <MotionButton variant={isSelected ? "selected" : "outline"} style={{ flex: 1 }} onClick={() => toggleCompare(property.id)}>{isSelected ? "비교 선택됨" : "비교에 추가"}</MotionButton>
          <MotionButton variant="outline" style={{ flex: 1 }} onClick={() => openDetailedReviews(property.id)}>{visibleReviews[property.id] ? "후기 접기" : "상세 후기 -20P"}</MotionButton>
          <MotionButton variant="dark" style={{ flex: 1 }} onClick={() => setDetailPropertyId(property.id)}>상세 보기</MotionButton>
        </div>
        {visibleReviews[property.id] && <div style={styles.reviewBox}>{property.reviews.map((review) => <div key={review.id} style={styles.reviewItem}><strong>{review.author} · ★ {review.rating}</strong><p>{review.text}</p></div>)}</div>}
      </article>
    );
  }

  function AuthModal() {
    if (!authMode) return null;
    const isSignup = authMode === "signup";
    return (
      <div style={styles.modalOverlay}>
        <div style={styles.modal}>
          <div style={styles.sectionHeader}><SectionTitle eyebrow={isSignup ? "SIGN UP" : "LOGIN"} title={isSignup ? "회원가입" : "로그인"} /><MotionButton variant="ghost" onClick={() => setAuthMode(null)}>닫기</MotionButton></div>
          {isSignup ? <form style={styles.authForm} onSubmit={handleSignup}>
            <label style={styles.label}>아이디<input style={styles.input} value={signupForm.userId} onChange={(event) => setSignupForm((prev) => ({ ...prev, userId: event.target.value }))} placeholder="아이디 입력" /></label>
            <label style={styles.label}>비밀번호<input style={styles.input} type="password" value={signupForm.password} onChange={(event) => setSignupForm((prev) => ({ ...prev, password: event.target.value }))} placeholder="비밀번호 입력" /></label>
            <label style={styles.label}>비밀번호 확인<input style={styles.input} type="password" value={signupForm.confirmPassword} onChange={(event) => setSignupForm((prev) => ({ ...prev, confirmPassword: event.target.value }))} placeholder="비밀번호 재입력" /></label>
            <label style={styles.label}>닉네임<input style={styles.input} value={signupForm.nickname} onChange={(event) => setSignupForm((prev) => ({ ...prev, nickname: event.target.value }))} placeholder="닉네임 입력" /></label>
            <label style={styles.label}>대학교<input style={styles.input} value={signupForm.university} onChange={(event) => setSignupForm((prev) => ({ ...prev, university: event.target.value }))} /></label>
            <label style={styles.label}>관심 거주 지역<select style={styles.input} value={signupForm.region} onChange={(event) => setSignupForm((prev) => ({ ...prev, region: event.target.value }))}><option>가좌동</option><option>칠암동</option><option>호탄동</option><option>상대동</option><option>평거동</option></select></label>
            <MotionButton type="submit" variant="primary" style={{ gridColumn: "1 / -1" }}>회원가입 완료하고 100P 받기</MotionButton>
          </form> : <form style={styles.authForm} onSubmit={handleLogin}>
            <label style={styles.label}>아이디<input style={styles.input} value={loginForm.userId} onChange={(event) => setLoginForm((prev) => ({ ...prev, userId: event.target.value }))} placeholder="아이디 입력" /></label>
            <label style={styles.label}>비밀번호<input style={styles.input} type="password" value={loginForm.password} onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))} placeholder="비밀번호 입력" /></label>
            <div style={styles.loginHint}><strong>테스트 계정</strong><p>일반 사용자: test / 1234</p></div>
            <MotionButton type="submit" variant="primary" style={{ gridColumn: "1 / -1" }}>로그인</MotionButton>
          </form>}
        </div>
      </div>
    );
  }

  function PreferenceModal() {
    if (!preferenceModalOpen) return null;
    return (
      <div style={styles.modalOverlay}>
        <div style={styles.preferenceModal}>
          <div style={styles.sectionHeader}><SectionTitle eyebrow="AI RECOMMENDATION" title="나에게 맞는 매물 찾기" /><MotionButton variant="ghost" onClick={() => setPreferenceModalOpen(false)}>나중에 입력</MotionButton></div>
          <p style={styles.preferenceIntro}>원하는 조건을 입력하면 마이페이지에서 조건에 가까운 매물을 추천해드립니다.</p>
          <div style={styles.preferenceFormGrid}>
            <label style={styles.label}>원하는 매물 유형<select style={styles.input} value={recommendForm.type} onChange={(event) => setRecommendForm((prev) => ({ ...prev, type: event.target.value }))}><option>전체</option><option>원룸</option><option>오피스텔</option><option>투룸</option><option>쉐어하우스</option></select></label>
            <label style={styles.label}>월세 상한: {recommendForm.maxRent}만 원<input style={styles.range} type="range" min="25" max="70" value={recommendForm.maxRent} onChange={(event) => setRecommendForm((prev) => ({ ...prev, maxRent: Number(event.target.value) }))} /></label>
            <label style={styles.label}>관리비 상한: {recommendForm.maxMaintenance}만 원<input style={styles.range} type="range" min="5" max="20" value={recommendForm.maxMaintenance} onChange={(event) => setRecommendForm((prev) => ({ ...prev, maxMaintenance: Number(event.target.value) }))} /></label>
            <label style={styles.label}>학교와의 거리: {recommendForm.maxDistance}분 이내<input style={styles.range} type="range" min="5" max="30" value={recommendForm.maxDistance} onChange={(event) => setRecommendForm((prev) => ({ ...prev, maxDistance: Number(event.target.value) }))} /></label>
          </div>
          <section style={styles.preferenceSection}><h3 style={styles.cardTitle}>필수 기본 옵션</h3><div style={styles.checkboxGrid}>{basicPreferenceOptions.map((option) => <button key={option} type="button" style={recommendForm.options.includes(option) ? styles.checkedPill : styles.uncheckedPill} onClick={() => toggleRecommendOption("options", option)}>{option}</button>)}</div></section>
          <section style={styles.preferenceSection}><h3 style={styles.cardTitle}>중요 생활 조건</h3><div style={styles.checkboxGrid}>{lifePreferenceOptions.map((condition) => <button key={condition} type="button" style={recommendForm.conditions.includes(condition) ? styles.checkedPill : styles.uncheckedPill} onClick={() => toggleRecommendOption("conditions", condition)}>{condition}</button>)}</div></section>
          <div style={styles.preferenceActionRow}><MotionButton variant="outline" onClick={() => setPreferenceModalOpen(false)}>나중에 입력</MotionButton><MotionButton variant="primary" onClick={saveRecommendationPreference}>맞춤 추천 저장</MotionButton></div>
        </div>
      </div>
    );
  }

  function DetailModal() {
    if (!detailProperty) return null;
    const totalCost = detailProperty.rent + detailProperty.maintenance;
    const analysis = analyzeReviews(detailProperty.reviews);
    const checklist = [
      { title: "관리비 포함 항목 확인", description: `현재 관리비는 ${detailProperty.maintenance}만 원입니다. 인터넷, 수도, 전기, 난방 포함 여부를 확인해야 합니다.` },
      { title: "방음·소음 직접 확인", description: analysis.warning.includes("소음") || analysis.warning.includes("방음") ? "후기에서 소음 또는 방음 관련 키워드가 확인되었습니다. 저녁 시간대 방문 확인이 필요합니다." : "후기상 큰 소음 이슈는 적지만 벽간소음은 현장 확인이 필요합니다." },
      { title: "벌레·곰팡이·방충망 상태 확인", description: analysis.warning.includes("벌레") || analysis.warning.includes("방충망") ? "후기에서 벌레 또는 방충망 관련 언급이 있습니다. 창틀, 배수구, 방충망을 확인해야 합니다." : "벌레 관련 반복 언급은 적지만 배수구와 창틀 확인은 권장됩니다." },
      { title: "통학 시간 검증", description: `표기된 통학 시간은 약 ${detailProperty.distance}분입니다. 등교 시간대 실제 이동 시간을 확인하는 것이 좋습니다.` },
      { title: "계약서 특약 확인", description: "중도 퇴실, 관리비 정산, 시설 고장 책임, 보증금 반환 조건을 계약 전 확인해야 합니다." },
    ];

    return (
      <div style={styles.modalOverlay}>
        <div style={styles.detailModal}>
          <div style={styles.sectionHeader}><SectionTitle eyebrow="PROPERTY DETAIL" title="매물 상세 정보" /><MotionButton variant="ghost" onClick={() => setDetailPropertyId(null)}>닫기</MotionButton></div>
          <div style={styles.detailGrid}>
            <section style={styles.detailSection}><p style={styles.location}>{detailProperty.district}</p><h3 style={styles.propertyName}>{detailProperty.name}</h3><p style={styles.meta}>{detailProperty.type} · 통학 {detailProperty.distance}분 · 후기 {detailProperty.reviews.length}개</p><TagList items={detailProperty.tags} /><p style={styles.optionText}>옵션: {detailProperty.options.join(", ")}</p><div style={styles.detailInfoGrid}><PriceItem label="보증금" value={`${detailProperty.deposit}만`} /><PriceItem label="월세" value={`${detailProperty.rent}만`} /><PriceItem label="관리비" value={`${detailProperty.maintenance}만`} /><PriceItem label="월 고정비" value={`${totalCost}만`} /></div></section>
            <section style={styles.detailSection}><h3 style={styles.cardTitle}>AI 요약 및 키워드</h3>{unlockedAi[detailProperty.id] ? <><p style={styles.aiSummary}>{analysis.summary}</p><p style={styles.keywordTitle}>긍정 키워드</p><TagList items={analysis.positive} type="good" /><p style={styles.keywordTitle}>주의 키워드</p><TagList items={analysis.warning} type="warning" /></> : <div style={styles.lockBox}><p style={styles.emptyText}>AI 요약은 포인트 사용 후 열람할 수 있습니다.</p><MotionButton variant="primary" onClick={() => unlockAiAnalysis(detailProperty.id)}>AI 분석 보기 -50P</MotionButton></div>}</section>
          </div>
          <section style={styles.detailSectionFull}><h3 style={styles.cardTitle}>계약 전 체크리스트</h3><div style={styles.checklistGrid}>{checklist.map((item) => <div key={item.title} style={styles.checklistItem}><span style={styles.checkDot}>✓</span><div><strong>{item.title}</strong><p>{item.description}</p></div></div>)}</div></section>
          <section style={styles.detailSectionFull}><h3 style={styles.cardTitle}>실사용 후기</h3><div style={styles.detailReviewGrid}>{detailProperty.reviews.map((review) => <div key={review.id} style={styles.reviewPreviewItem}><div style={styles.reviewPreviewHeader}><strong>★ {review.rating}</strong><span style={review.certified ? styles.certifiedBadge : styles.normalBadge}>{review.certified ? "계약서 인증" : "일반 후기"}</span></div><p style={styles.reviewPreviewText}>{review.text}</p></div>)}</div></section>
        </div>
      </div>
    );
  }

  function ActionCard({ title, description, buttonText, onClick }) {
    return <article style={styles.actionCard}><h3 style={styles.cardTitle}>{title}</h3><p style={styles.flowText}>{description}</p><MotionButton variant="primary" onClick={onClick} style={styles.actionButton}>{buttonText}</MotionButton></article>;
  }

  function MetricCard({ title, value, description }) {
    return <article style={styles.metricCard}><p style={styles.metricTitle}>{title}</p><strong style={styles.metricValue}>{value}</strong><p style={styles.metricDescription}>{description}</p></article>;
  }

  function SectionTitle({ eyebrow, title }) {
    return <div><p style={styles.eyebrow}>{eyebrow}</p><h2 style={styles.sectionTitle}>{title}</h2></div>;
  }

  function PriceItem({ label, value }) {
    return <div style={styles.priceItem}><span style={styles.smallText}>{label}</span><strong>{value}</strong></div>;
  }

  function TagList({ items, type = "normal" }) {
    const tagStyle = type === "good" ? styles.goodTag : type === "warning" ? styles.warningTag : styles.tag;
    return <div style={styles.tagWrap}>{items.map((item) => <span key={item} style={tagStyle}>{item}</span>)}</div>;
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div><p style={styles.eyebrow}>대학가 인근 주거정보 비교 서비스</p><h1 style={styles.logo}>월세가 3조</h1></div>
        <div style={styles.headerRight}>
  {currentUser && (
    <div style={styles.pointBox}>
      <span style={styles.pointLabel}>{currentUser.nickname}님</span>
      <strong style={styles.pointValue}>{currentUser.points}P</strong>
    </div>
  )}

  {currentUser ? (
    <MotionButton variant="outline" onClick={handleLogout}>
      로그아웃
    </MotionButton>
  ) : (
    <div style={styles.signupCtaWrap}>
      <span style={styles.signupNudge}>맞춤 매물 추천받기 →</span>
      <div style={styles.loginButtonGroup}>
        <MotionButton variant="outline" onClick={() => setAuthMode("login")}>
          로그인
        </MotionButton>
        <MotionButton variant="dark" onClick={() => setAuthMode("signup")}>
          회원가입
        </MotionButton>
      </div>
    </div>
  )}
</div>
</header>

      <nav style={styles.nav}>{navItems.map((item) => <MotionButton key={item.id} variant={currentPage === item.id ? "selected" : "ghost"} onClick={() => setCurrentPage(item.id)} style={styles.navButton}>{item.label}</MotionButton>)}</nav>

      <section style={styles.adBanner}><div><strong>[광고]</strong> 지역 이사 서비스 · 생활용품 · 인터넷 설치</div><MotionButton variant="dark" onClick={watchAd}>광고 시청 +30P</MotionButton></section>
      <main style={styles.main}>{renderPage()}</main>
      {AuthModal()}
      {PreferenceModal()}
      {DetailModal()}
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#f4f6fb", color: "#172033" },
  header: { maxWidth: "1200px", margin: "0 auto", padding: "24px 20px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px" },
  headerRight: { display: "flex", alignItems: "center", gap: "12px" },
  loginButtonGroup: { display: "flex", gap: "8px" },
  signupCtaWrap: { display: "flex", alignItems: "center", gap: "10px" },
  signupNudge: { color: "#64748b", fontSize: "13px", fontWeight: 800, whiteSpace: "nowrap" },
  logo: { margin: 0, fontSize: "36px", fontWeight: 900, color: "#111827" },
  eyebrow: { margin: "0 0 6px", fontSize: "13px", fontWeight: 900, letterSpacing: "0.08em", color: "#5b6cff" },
  nav: { maxWidth: "1200px", margin: "0 auto", padding: "0 20px 18px", display: "flex", gap: "10px", flexWrap: "wrap" },
  navButton: { minWidth: "92px" },
  pointBox: { background: "#111827", color: "white", padding: "13px 18px", borderRadius: "18px", minWidth: "130px", textAlign: "right", boxShadow: "0 12px 30px rgba(17, 24, 39, 0.18)" },
  pointLabel: { display: "block", fontSize: "12px", color: "#cbd5e1" },
  pointValue: { fontSize: "24px" },
  adBanner: { maxWidth: "1200px", margin: "0 auto 20px", padding: "14px 20px", background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: "18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "14px" },
  main: { maxWidth: "1200px", margin: "0 auto", padding: "0 20px 60px" },
  hero: { display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: "24px" },
  heroText: { background: "linear-gradient(135deg, #5b6cff, #8b5cf6)", color: "white", padding: "44px", borderRadius: "28px", boxShadow: "0 20px 50px rgba(91, 108, 255, 0.25)" },
  heroEyebrow: { margin: "0 0 10px", fontSize: "13px", fontWeight: 900, letterSpacing: "0.08em", color: "#dbeafe" },
  heroTitle: { margin: "0 0 16px", fontSize: "42px", lineHeight: 1.16, fontWeight: 900 },
  heroDescription: { maxWidth: "760px", fontSize: "17px", lineHeight: 1.7, color: "#eef2ff" },
  heroButtons: { display: "flex", gap: "12px", marginTop: "24px", flexWrap: "wrap" },
  heroCard: { background: "white", padding: "28px", borderRadius: "28px", boxShadow: "0 20px 50px rgba(15, 23, 42, 0.08)" },
  cardTitle: { margin: "0 0 14px", fontSize: "22px" },
  cleanList: { paddingLeft: "20px", lineHeight: 1.9, color: "#475569" },
  panel: { background: "white", borderRadius: "24px", padding: "26px", marginTop: "24px", boxShadow: "0 14px 36px rgba(15, 23, 42, 0.07)" },
  reviewSearchBox: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    gap: "12px",
    alignItems: "center",
  },
  reviewSearchInput: {
    height: "50px",
    border: "1px solid #dbe3ef",
    borderRadius: "16px",
    padding: "0 16px",
    fontSize: "15px",
    background: "#f8fafc",
    color: "#172033",
    fontWeight: 700,
  },
  searchHelpText: {
    margin: "12px 0 0",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: 1.6,
  },
  emptyResultBox: {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "18px",
    padding: "24px",
    textAlign: "center",
  },
  sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px", marginBottom: "20px" },
  sectionTitle: { margin: 0, fontSize: "26px" },
  resultCount: { margin: 0, color: "#64748b", fontWeight: 800 },
  metricGrid: { display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "16px", marginTop: "24px" },
  metricCard: { background: "white", borderRadius: "22px", padding: "22px", boxShadow: "0 14px 36px rgba(15, 23, 42, 0.07)" },
  metricTitle: { margin: "0 0 8px", color: "#64748b", fontWeight: 900 },
  metricValue: { display: "block", fontSize: "30px", color: "#111827" },
  metricDescription: { margin: "8px 0 0", color: "#64748b", lineHeight: 1.5 },
  filterGrid: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" },
  label: { display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: 900, color: "#334155" },
  input: { height: "44px", border: "1px solid #dbe3ef", borderRadius: "12px", padding: "0 12px", fontSize: "15px", background: "white", color: "#172033" },
  textarea: { minHeight: "120px", border: "1px solid #dbe3ef", borderRadius: "12px", padding: "12px", fontSize: "15px", resize: "vertical" },
  range: { width: "100%" },
  propertyGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "20px", marginTop: "24px" },
  paginationWrap: { display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", marginTop: "24px" },
  propertyCard: { background: "white", borderRadius: "24px", padding: "24px", boxShadow: "0 14px 36px rgba(15, 23, 42, 0.07)" },
  cardTop: { display: "flex", justifyContent: "space-between", gap: "16px" },
  location: { margin: "0 0 6px", color: "#64748b", fontWeight: 900 },
  propertyName: { margin: 0, fontSize: "24px" },
  propertyNameSmall: { margin: 0, fontSize: "20px" },
  rating: { background: "#eef2ff", color: "#4f46e5", height: "34px", padding: "8px 12px", borderRadius: "999px", fontWeight: 900, whiteSpace: "nowrap" },
  priceBox: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginTop: "18px" },
  priceItem: { background: "#f8fafc", borderRadius: "14px", padding: "12px" },
  smallText: { display: "block", fontSize: "12px", color: "#64748b", marginBottom: "4px" },
  meta: { color: "#475569", fontWeight: 700, lineHeight: 1.6 },
  tagWrap: { display: "flex", flexWrap: "wrap", gap: "8px" },
  tag: { padding: "7px 10px", borderRadius: "999px", background: "#f1f5f9", color: "#334155", fontSize: "13px", fontWeight: 800 },
  goodTag: { padding: "7px 10px", borderRadius: "999px", background: "#dcfce7", color: "#166534", fontSize: "13px", fontWeight: 900 },
  warningTag: { padding: "7px 10px", borderRadius: "999px", background: "#fee2e2", color: "#991b1b", fontSize: "13px", fontWeight: 900 },
  optionText: { color: "#64748b", fontSize: "14px" },
  buttonRow: { display: "flex", gap: "10px", marginTop: "16px" },
  buttonBase: { border: "none", borderRadius: "14px", padding: "12px 16px", fontWeight: 900, cursor: "pointer", transition: "transform 0.12s ease, opacity 0.12s ease, box-shadow 0.12s ease", boxShadow: "0 8px 18px rgba(15, 23, 42, 0.08)" },
  pressedButton: { transform: "scale(0.94)", opacity: 0.72, boxShadow: "none" },
  primaryButton: { background: "#5b6cff", color: "white" },
  darkButton: { background: "#111827", color: "white" },
  outlineButton: { background: "white", color: "#334155", border: "1px solid #dbe3ef" },
  ghostButton: { background: "#eef2ff", color: "#4f46e5", border: "1px solid transparent", boxShadow: "none" },
  selectedButton: { background: "#eef2ff", color: "#4f46e5", border: "1px solid #5b6cff" },
  disabledButton: { opacity: 0.5, cursor: "not-allowed" },
  whiteOutlineButton: { border: "1px solid rgba(255,255,255,0.55)", background: "rgba(255,255,255,0.18)", color: "white" },
  reviewBox: { marginTop: "16px", background: "#f8fafc", borderRadius: "18px", padding: "14px" },
  reviewItem: { borderBottom: "1px solid #e2e8f0", padding: "10px 0", color: "#334155", lineHeight: 1.6 },
  chartBox: { maxWidth: "900px", margin: "0 auto" },
  tableWrap: { overflowX: "auto", marginTop: "18px" },
  table: { width: "100%", borderCollapse: "collapse", minWidth: "760px" },
  th: { padding: "14px 12px", borderBottom: "1px solid #e2e8f0", textAlign: "left", fontSize: "14px", background: "#f8fafc", color: "#334155", whiteSpace: "nowrap" },
  td: { padding: "14px 12px", borderBottom: "1px solid #e2e8f0", textAlign: "left", fontSize: "14px", color: "#475569", whiteSpace: "nowrap" },
  emptyText: { color: "#64748b", lineHeight: 1.6 },
  reviewForm: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" },
  checkLabel: { display: "flex", alignItems: "center", gap: "8px", fontWeight: 900, color: "#334155" },
  reviewListGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px", marginTop: "20px" },
  reviewListCard: { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px" },
  reviewListBody: { display: "flex", flexDirection: "column", gap: "12px", marginTop: "16px" },
  reviewPreviewItem: { background: "white", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "14px" },
  reviewPreviewHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "8px" },
  reviewPreviewText: { margin: 0, color: "#334155", lineHeight: 1.65 },
  certifiedBadge: { padding: "6px 9px", borderRadius: "999px", background: "#dcfce7", color: "#166534", fontSize: "12px", fontWeight: 900, whiteSpace: "nowrap" },
  normalBadge: { padding: "6px 9px", borderRadius: "999px", background: "#f1f5f9", color: "#475569", fontSize: "12px", fontWeight: 900, whiteSpace: "nowrap" },
  aiGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px", marginTop: "20px" },
  aiCard: { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px" },
  aiSummary: { lineHeight: 1.7, color: "#334155", fontWeight: 700 },
  keywordTitle: { margin: "14px 0 8px", fontSize: "13px", fontWeight: 900, color: "#64748b" },
  lockBox: { marginTop: "18px" },
  pointActionGrid: { display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "16px" },
  actionCard: { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", minHeight: "230px", display: "flex", flexDirection: "column", alignItems: "stretch" },
  actionButton: { marginTop: "auto", alignSelf: "center", minWidth: "150px", textAlign: "center" },
  flowText: { color: "#475569", lineHeight: 1.65 },
  modalOverlay: { position: "fixed", inset: 0, background: "rgba(15, 23, 42, 0.55)", display: "flex", justifyContent: "center", alignItems: "center", padding: "20px", zIndex: 1000 },
  modal: { width: "min(720px, 100%)", background: "white", borderRadius: "24px", padding: "26px", boxShadow: "0 30px 80px rgba(15, 23, 42, 0.35)" },
  authForm: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  loginHint: { gridColumn: "1 / -1", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "14px", color: "#475569", lineHeight: 1.4 },
  myInfoGrid: { display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "16px" },
  recommendEmptyBox: { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "22px" },
  preferenceSummary: { display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "18px" },
  recommendGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px" },
  recommendCard: { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px" },
  reasonList: { margin: "8px 0 0", paddingLeft: "20px", color: "#475569", lineHeight: 1.7 },
  preferenceModal: { width: "min(860px, 100%)", maxHeight: "88vh", overflowY: "auto", background: "white", borderRadius: "24px", padding: "26px", boxShadow: "0 30px 80px rgba(15, 23, 42, 0.35)" },
  preferenceIntro: { color: "#475569", lineHeight: 1.7, marginTop: 0 },
  preferenceFormGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px", marginTop: "18px" },
  preferenceSection: { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "18px", marginTop: "18px" },
  checkboxGrid: { display: "flex", flexWrap: "wrap", gap: "10px" },
  checkedPill: { border: "1px solid #5b6cff", borderRadius: "999px", background: "#eef2ff", color: "#4f46e5", padding: "10px 13px", fontWeight: 900, cursor: "pointer" },
  uncheckedPill: { border: "1px solid #dbe3ef", borderRadius: "999px", background: "white", color: "#334155", padding: "10px 13px", fontWeight: 900, cursor: "pointer" },
  preferenceActionRow: { display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" },
  detailModal: { width: "min(980px, 100%)", maxHeight: "88vh", overflowY: "auto", background: "white", borderRadius: "24px", padding: "26px", boxShadow: "0 30px 80px rgba(15, 23, 42, 0.35)" },
  detailGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" },
  detailSection: { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px" },
  detailSectionFull: { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", marginTop: "18px" },
  detailInfoGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginTop: "18px" },
  checklistGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" },
  checklistItem: { display: "flex", gap: "12px", background: "white", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "14px", color: "#334155", lineHeight: 1.55 },
  checkDot: { flex: "0 0 28px", width: "28px", height: "28px", borderRadius: "999px", background: "#5b6cff", color: "white", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 900 },
  detailReviewGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" },
};
