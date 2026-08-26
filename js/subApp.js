/**
 * subApp.js - 3개 상품 완벽 대응 동적 서브 스크립트
 */

// [1] 로컬 환경(CORS 차단)에서도 1, 2, 3번이 각각 완벽하게 나오도록 내장한 3개 백업 데이터
const fallbackProductList = [
  {
    id: 1,
    productCode: "AVP4611-2610107C00",
    category: "해외패키지 > 동남아 > 베트남 > 다낭/호이안",
    badge: "TOP PICK",
    title: "[노랑풍선] 다낭/호이안 5일 #5성급호텔 #NO옵션NO팁 #목식당씨푸드 #바나힐",
    summaryDesc: "부모님 효도여행 1위! 팁과 옵션 부담 없이 즐기는 프리미엄 다낭 힐링 여행 ★ 4.9 (412)",
    mainImage: "img/sanpum/sp11.jpg",
    gallery: [
      "img/sanpum/sp11.jpg",
      "img/sanpum/sp13.jpg",
      "img/sanpum/sp15.png"
    ],
    flightInfo: {
      airline: "제주항공 (7C2903 / 7C2904) 직항",
      departure: "2026.10.10(토) 21:20 인천 출발 → 00:05 다낭 도착",
      arrival: "2026.10.14(수) 01:30 다낭 출발 → 08:00 인천 도착",
      hotel: "포포인츠 바이 쉐라톤 다낭 (5성급)"
    },
    price: { adult: 499000, child: 449000 },
    benefits: [
      "🎁 34만원 상당 혜택: NO가이드/기사경비($50 포함), NO선택관광",
      "🏨 전 일정 5성급 특급 호텔 숙박 (오션뷰 업그레이드)",
      "🦀 다낭 핫플레이스 '목식당' 프리미엄 씨푸드 세트 제공",
      "🚡 바나힐 국립공원 케이블카 & 골든브릿지 투어 포함"
    ],
    itinerary: [
      {
        day: "1일차", date: "10.10 토",
        title: "인천 출발 → 다낭 국제공항 도착 후 호텔 투숙",
        meals: "조식: 불포함 | 중식: 불포함 | 석식: 기내식", hotel: "포포인츠 바이 쉐라톤 다낭",
        schedule: ["인천 국제공항 집결 및 탑승", "다낭 도착 후 가이드 미팅 및 호텔 체크인"]
      },
      {
        day: "2일차", date: "10.11 일",
        title: "다낭 핑크성당 & 미케비치 & 목식당 씨푸드",
        meals: "조식: 호텔식 | 중식: 분짜특식 | 석식: 목식당 씨푸드", hotel: "5성급 호텔",
        schedule: ["다낭 핑크성당 및 영흥사 67m 해수관음상 관광", "전통 전신 마사지 90분 체험", "목식당 씨푸드 만찬"]
      }
    ],
    inclusions: ["왕복 항공권 및 유류할증료", "5성급 호텔 숙박", "일정표 내 모든 식사 및 입장료"],
    exclusions: ["개인 경비 및 매너팁"]
  },
  {
    id: 2,
    productCode: "HAN5012-2610157C00",
    category: "해외패키지 > 동남아 > 베트남 > 하노이/하롱베이",
    badge: "베스트셀러",
    title: "[노랑풍선] 하노이/하롱베이 5일 #전일정특급호텔 #비경투어 #크루즈디너",
    summaryDesc: "유네스코 세계자연유산 하롱베이 3,000여 개 섬 절경과 럭셔리 크루즈 투어 ★ 4.8 (280)",
    mainImage: "img/sanpum/sp13.jpg",
    gallery: [
      "img/sanpum/sp11.jpg",
      "img/sanpum/sp13.jpg",
      "img/sanpum/sp14.jpg"
    ],
    flightInfo: {
      airline: "베트남항공 (VN415 / VN414) 국적기",
      departure: "2026.10.15(목) 18:05 인천 출발 → 20:30 하노이 도착",
      arrival: "2026.10.19(월) 23:35 하노이 출발 → 05:50 인천 도착",
      hotel: "하롱베이 빈펄 리조트 & 스파 (5성급)"
    },
    price: { adult: 399000, child: 349000 },
    benefits: [
      "🚢 하롱베이 럭셔리 유람선 탑승 및 선상 해산물 뷔페",
      "🚡 2층 케이블카 탑승 & 썬월드 하롱파크 대관람차 체험",
      "🛶 유네스코 옌뜨 국립공원 케이블카 및 승려사리탑 관광"
    ],
    itinerary: [
      {
        day: "1일차", date: "10.15 목",
        title: "인천 출발 → 하노이 도착 후 호텔 이동",
        meals: "조식: 불포함 | 중식: 불포함 | 석식: 기내식", hotel: "하노이 특급 호텔",
        schedule: ["인천 국제공항 출발", "하노이 노이바이 공항 도착 후 가이드 미팅 및 투숙"]
      },
      {
        day: "2일차", date: "10.16 금",
        title: "하롱베이 이동 & 럭셔리 비경 크루즈 투어",
        meals: "조식: 호텔식 | 중식: 선상 해산물 뷔페 | 석식: 현지식", hotel: "빈펄 리조트",
        schedule: ["하롱베이 전용 유람선 탑승", "석회동굴(승솟동굴), 티톱섬 전망대 관광", "스피드보트 투어"]
      }
    ],
    inclusions: ["국적기 왕복 항공권", "빈펄 리조트 숙박", "하롱베이 선상 뷔페 및 입장료"],
    exclusions: ["가이드/기사 경비 ($50 현지 지불)", "개인 경비"]
  },
  {
    id: 3,
    productCode: "MYJ3012-2610207C00",
    category: "해외패키지 > 일본 > 시코쿠 > 마츠야마",
    badge: "감성힐링",
    title: "[노랑풍선] 마츠야마 온천 3일 #도고온천본관 #마츠야마성 #족욕체험",
    summaryDesc: "3천 년 역사의 도고온천과 센과 치히로의 배경지! 소도시 힐링 감성 여행 ★ 4.9 (195)",
    mainImage: "img/sanpum/sp10.jpg",
    gallery: [
      "img/sanpum/sp10.jpg",
      "img/sanpum/sp8.jpg",
      "img/sanpum/sp6.jpg"
    ],
    flightInfo: {
      airline: "에어서울 (RS724 / RS723) 직항",
      departure: "2026.10.20(화) 07:15 인천 출발 → 08:50 마츠야마 도착",
      arrival: "2026.10.22(목) 17:30 마츠야마 출발 → 19:10 인천 도착",
      hotel: "도고온천 야마토야 료칸 호텔"
    },
    price: { adult: 549000, child: 499000 },
    benefits: [
      "♨️ 3,000년 역사 일본 최고(最古) '도고온천 본관' 입욕권 제공",
      "🏯 공중 로프웨이 타고 오르는 '마츠야마 성' 천수각 입장권 포함",
      "🍊 에히메현 명물 '수도꼭지 감귤 주스' 시음 체험"
    ],
    itinerary: [
      {
        day: "1일차", date: "10.20 화",
        title: "인천 출발 → 마츠야마 도착 후 도고온천 거리 산책",
        meals: "조식: 불포함 | 중식: 도미밥 정식 | 석식: 료칸 가이세키", hotel: "도고온천 야마토야 료칸",
        schedule: ["마츠야마 공항 도착", "봇짱 가라쿠리 시계탑 및 족욕탕 체험", "도고온천 본관 온천욕"]
      },
      {
        day: "2일차", date: "10.21 수",
        title: "마츠야마성 로프웨이 & 반스이소 프랑스식 별장 관람",
        meals: "조식: 호텔식 | 중식: 현지 라멘세트 | 석식: 자유식", hotel: "도고온천 야마토야 료칸",
        schedule: ["로프웨이 탑승 및 마츠야마성 관람", "오카이도 아케이드 번화가 자유 쇼핑"]
      }
    ],
    inclusions: ["왕복 항공권", "전 일정 료칸 온천 호텔 숙박", "가이세키 석식 1회 및 주요 입장료"],
    exclusions: ["2일차 석식(자유식 1회)", "개인 경비"]
  }
];

// 전역 계산 변수
let adultUnitPrice = 0;
let childUnitPrice = 0;
let countAdult = 1;
let countChild = 0;

document.addEventListener("DOMContentLoaded", () => {
  initSubPage();
});

// [2] 서브 페이지 초기화 함수
async function initSubPage() {
  // 주소창에서 ?id=값 가져오기 (문자열 -> 숫자로 변환)
  const urlParams = new URLSearchParams(window.location.search);
  const targetId = parseInt(urlParams.get("id")) || 1;

  try {
    const response = await fetch("subData.json");
    if (!response.ok) throw new Error("JSON 통신 에러");

    const data = await response.json();
    let productList = Array.isArray(data) ? data : [data];

    // id가 일치하는 상품 검색
    const targetProduct = productList.find(p => Number(p.id) === targetId) || productList[0];
    renderAll(targetProduct);

  } catch (error) {
    console.warn("백업 데이터에서 id=" + targetId + " 상품을 렌더링합니다.");
    const targetProduct = fallbackProductList.find(p => Number(p.id) === targetId) || fallbackProductList[0];
    renderAll(targetProduct);
  }
}

// [3] 화면 렌더링 함수
function renderAll(data) {
  adultUnitPrice = data.price?.adult || 0;
  childUnitPrice = data.price?.child || 0;
  countAdult = 1;
  countChild = 0;

  // 1. 기본 정보
  safeSetText("breadcrumbCategory", data.category);
  safeSetText("productCode", `상품코드: ${data.productCode}`);
  safeSetText("productTitle", data.title);
  safeSetText("productSummary", data.summaryDesc);

  const mainImg = document.getElementById("mainGalleryImg");
  if (mainImg && data.mainImage) mainImg.src = data.mainImage;

  // 2. 썸네일
  const thumbRow = document.getElementById("galleryThumbs");
  if (thumbRow && data.gallery) {
    thumbRow.innerHTML = data.gallery.map((imgUrl, idx) => `
      <div class="thumb-item ${idx === 0 ? 'active' : ''}" onclick="changeMainImage('${imgUrl}', this)">
        <img src="${imgUrl}" alt="썸네일">
      </div>
    `).join("");
  }

  // 3. 항공/호텔
  safeSetText("specAirline", data.flightInfo?.airline);
  safeSetText("specDeparture", data.flightInfo?.departure);
  safeSetText("specArrival", data.flightInfo?.arrival);
  safeSetText("specHotel", data.flightInfo?.hotel);

  // 4. 특전
  const benefitList = document.getElementById("benefitList");
  if (benefitList && data.benefits) {
    benefitList.innerHTML = data.benefits.map(b => `<li>${b}</li>`).join("");
  }

  // 5. 일정표
  const itineraryBox = document.getElementById("itineraryTimeline");
  if (itineraryBox && data.itinerary) {
    itineraryBox.innerHTML = data.itinerary.map(item => `
      <div class="itinerary-day-card">
        <div class="day-badge-marker">
          <div class="day-circle-icon"></div>
          <span class="day-title-head">${item.day}</span>
          <span class="day-date-txt">(${item.date})</span>
        </div>
        <div class="day-content-body">
          <h4 class="day-headline">${item.title}</h4>
          <div class="day-meal-box">
            🍽️ <strong>식사:</strong> ${item.meals} &nbsp;|&nbsp; 🏨 <strong>숙박:</strong> ${item.hotel}
          </div>
          <ul class="day-schedule-list">
            ${item.schedule.map(s => `<li>${s}</li>`).join("")}
          </ul>
        </div>
      </div>
    `).join("");
  }

  // 6. 포함/불포함
  const incList = document.getElementById("inclusionList");
  if (incList && data.inclusions) {
    incList.innerHTML = data.inclusions.map(i => `<li>✓ ${i}</li>`).join("");
  }
  const excList = document.getElementById("exclusionList");
  if (excList && data.exclusions) {
    excList.innerHTML = data.exclusions.map(e => `<li>✕ ${e}</li>`).join("");
  }

  // 7. 우측 사이드바 가격
  safeSetText("sideAdultPrice", `${adultUnitPrice.toLocaleString()}원`);
  safeSetText("txtAdultCount", countAdult);
  safeSetText("txtChildCount", countChild);

  setupQuantityListeners();
  updateTotalCalculation();
  setupStickyTabScroll();
}

function safeSetText(id, text) {
  const el = document.getElementById(id);
  if (el && text) el.textContent = text;
}

function changeMainImage(url, el) {
  const mainImg = document.getElementById("mainGalleryImg");
  if (mainImg) mainImg.src = url;
  document.querySelectorAll(".thumb-item").forEach(item => item.classList.remove("active"));
  if (el) el.classList.add("active");
}

function setupQuantityListeners() {
  const btnAdultMinus = document.getElementById("btnAdultMinus");
  const btnAdultPlus = document.getElementById("btnAdultPlus");
  const btnChildMinus = document.getElementById("btnChildMinus");
  const btnChildPlus = document.getElementById("btnChildPlus");

  if (btnAdultMinus) {
    btnAdultMinus.onclick = () => {
      if (countAdult > 1) {
        countAdult--;
        safeSetText("txtAdultCount", countAdult);
        updateTotalCalculation();
      }
    };
  }
  if (btnAdultPlus) {
    btnAdultPlus.onclick = () => {
      countAdult++;
      safeSetText("txtAdultCount", countAdult);
      updateTotalCalculation();
    };
  }
  if (btnChildMinus) {
    btnChildMinus.onclick = () => {
      if (countChild > 0) {
        countChild--;
        safeSetText("txtChildCount", countChild);
        updateTotalCalculation();
      }
    };
  }
  if (btnChildPlus) {
    btnChildPlus.onclick = () => {
      countChild++;
      safeSetText("txtChildCount", countChild);
      updateTotalCalculation();
    };
  }
}

function updateTotalCalculation() {
  const total = (countAdult * adultUnitPrice) + (countChild * childUnitPrice);
  safeSetText("totalPriceDisplay", `${total.toLocaleString()}원`);
}

function setupStickyTabScroll() {
  const tabs = document.querySelectorAll(".tab-nav-btn");
  tabs.forEach(tab => {
    tab.onclick = (e) => {
      tabs.forEach(t => t.classList.remove("active"));
      e.target.classList.add("active");
      const targetId = e.target.getAttribute("data-target");
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const topPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 65;
        window.scrollTo({ top: topPosition, behavior: "smooth" });
      }
    };
  });
}