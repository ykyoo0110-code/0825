
let currentSlideIndex = 0;
let totalBannersCount = 0;
const VISIBLE_CARDS_COUNT = 3;
let autoSlideTimer = null;

document.addEventListener("DOMContentLoaded", () => {
  initMainApp();
});

// 메인 초기화 함수
async function initMainApp() {
  try {
    const response = await fetch("json/data.json");
    if (!response.ok) throw new Error(`HTTP 통신 에러: ${response.status}`);
    
    const data = await response.json();

    // 헤더 렌더링
    renderHeader(data.header);
    
    // 상단 배너 슬라이더 초기화
    initTopBannerSlider(data.topBanners);
    
    // 상품 목록 렌더링
    renderRecentProducts(data.recentProducts);
    
    // 타임특가 렌더링 & 타이머
    renderTimeDeal(data.timeDeal);
    startTimeDealCountdown(data.timeDeal.targetSeconds);
    
    // 원형 테마 렌더링
    renderThemes(data.themes);

    // 푸터 전체 영역 렌더링
    if (data.footer) {
      renderFooter(data.footer);
    }

  } catch (error) {
    console.error("데이터 로드 실패:", error);
  }
}

/* ================= 헤더 렌더링 ================= */
function renderHeader(header) {
  document.getElementById("topNavList").innerHTML = header.topNav
    .map(item => `<li><a href="#">${item}</a></li>`).join("");
  
  document.getElementById("searchInput").placeholder = header.searchPlaceholder;
  
  document.getElementById("quickLinks").innerHTML = header.quickLinks
    .map(item => `<a href="#">${item}</a>`).join('<span style="color:#ddd; margin:0 4px;">·</span>');
  
  document.getElementById("gnbList").innerHTML = header.gnb
    .map(item => `<li><a href="#">${item}</a></li>`).join("");
}

/* ================= 슬라이더 렌더링 ================= */
// [수정] 상단 프로모션 배너 슬라이더 초기화 및 서브 링크 연결
function initTopBannerSlider(banners) {
  totalBannersCount = banners.length;
  const track = document.getElementById("sliderTrack");

  // 각 배너 카드를 <a> 링크 태그로 감싸서 클릭 시 서브 화면으로 이동
  track.innerHTML = banners.map((b, index) => {
    // 배너 데이터에 id가 있으면 사용하고, 없으면 순서대로 번호(1, 2, 3...) 부여
    const targetId = b.id || (index + 1);

    return `
      <a href="detailPackage.html?id=${targetId}" class="banner-card" style="text-decoration: none; color: inherit;">
        <img src="${b.imageUrl}" alt="${b.title}">
        <div class="overlay"></div>
        <div class="banner-content">
          <p class="banner-tag">${b.tag}</p>
          <h3 class="banner-title">${b.title}</h3>
        </div>
      </a>
    `;
  }).join("");

  // 좌/우 화살표 버튼 이벤트
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");

  if (btnPrev) {
    btnPrev.onclick = () => {
      moveSlide(-1);
      resetAutoSlide();
    };
  }

  if (btnNext) {
    btnNext.onclick = () => {
      moveSlide(1);
      resetAutoSlide();
    };
  }

  updateSliderUI();
  startAutoSlide();
}

function moveSlide(direction) {
  const maxIndex = totalBannersCount - VISIBLE_CARDS_COUNT;
  currentSlideIndex += direction;

  if (currentSlideIndex > maxIndex) {
    currentSlideIndex = 0;
  } else if (currentSlideIndex < 0) {
    currentSlideIndex = maxIndex;
  }
  updateSliderUI();
}

function updateSliderUI() {
  const track = document.getElementById("sliderTrack");
  const cardElement = track.querySelector(".banner-card");
  
  if (cardElement) {
    const cardWidth = cardElement.offsetWidth;
    const gap = 20;
    const moveDistance = (cardWidth + gap) * currentSlideIndex;
    
    // 슬라이드 카드 가로 이동
    track.style.transform = `translateX(-${moveDistance}px)`;
  }

  // 전체 페이지 수 계산
  const maxPage = totalBannersCount - VISIBLE_CARDS_COUNT + 1;
  
  // 숫자 표시 갱신 (예: 1 / 3)
  const pageIndicator = document.getElementById("pageIndicator");
  if (pageIndicator) {
    pageIndicator.textContent = `${currentSlideIndex + 1} / ${maxPage}`;
  }

  // 하단 검은색 게이지 선 이동 연산 (Progress Bar)
  const progressFill = document.getElementById("progressBarFill");
  if (progressFill && maxPage > 0) {
    // 게이지 선의 너비: 100% / 전체페이지수 (예: 3페이지면 33.333%)
    const fillWidthPercent = 100 / maxPage;
    progressFill.style.width = `${fillWidthPercent}%`;
    
    // 게이지 선의 위치: 인덱스 번호 * 100% 만큼 오른쪽으로 이동
    const moveXPercent = currentSlideIndex * 100;
    progressFill.style.transform = `translateX(${moveXPercent}%)`;
  }
}
function startAutoSlide() {
  autoSlideTimer = setInterval(() => {
    moveSlide(1);
  }, 3500);
}

function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}


/* ================= 상품 목록 렌더링 ================= */
// 메인 최근 본 여행 상품 목록 렌더링 함수
function renderRecentProducts(products) {
  const container = document.getElementById("recentProducts");
  if (!container) return;

  // 카드 클릭 시 ?id=1, ?id=2 번호표를 주소창에 달고 이동하도록 <a> 태그 적용
  container.innerHTML = products.map((item, index) => {
    // 상품 객체에 id가 없으면 순서대로 1, 2, 3 번호 부여
    const productId = item.id || (index + 1);
    
    return `
      <a href="detailPackage.html?id=${productId}" class="p-card" style="text-decoration: none; color: inherit;">
        <div class="p-thumb">
          <img src="${item.imageUrl}" alt="${item.title}">
          <span class="p-badge">${item.badge}</span>
        </div>
        <div class="p-info">
          <h4 class="p-title">${item.title}</h4>
          <p class="p-period">${item.period}</p>
          <p class="p-price">${item.price}<span>원~</span></p>
        </div>
      </a>
    `;
  }).join("");
}

/* ================= 타임특가 렌더링 ================= */
function renderTimeDeal(deal) {
  document.getElementById("dealThumb").src = deal.imageUrl;
  document.getElementById("dealTitle").textContent = deal.title;
  document.getElementById("dealDesc1").textContent = deal.desc1;
  document.getElementById("dealDesc2").textContent = deal.desc2;
  document.getElementById("dealDesc3").textContent = deal.desc3;
  document.getElementById("dealDiscountNotice").textContent = deal.discountNotice;
  document.getElementById("dealOriginPrice").textContent = `${deal.originPrice}원`;
  document.getElementById("dealSalePrice").textContent = `${deal.salePrice}원~`;
}

function startTimeDealCountdown(totalSeconds) {
  let remain = totalSeconds;
  const timerDisplay = document.getElementById("dealTimer");

  function update() {
    const hours = String(Math.floor(remain / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((remain % 3600) / 60)).padStart(2, "0");
    const seconds = String(remain % 60).padStart(2, "0");
    timerDisplay.textContent = `타임특가 0일 ${hours}:${minutes}:${seconds} 남음`;
    if (remain > 0) remain--;
  }

  update();
  setInterval(update, 1000);
}

/* ================= 원형 테마 여행지 ================= */
function renderThemes(themes) {
  const container = document.getElementById("themeCircles");
  container.innerHTML = themes.map(t => `
    <div class="circle-item">
      <img src="${t.imageUrl}" alt="${t.name}">
      <div class="circle-overlay"></div>
      <span class="circle-text">${t.name}</span>
    </div>
  `).join("");
}

/* ================= 푸터 영역 비동기 렌더링 ================= */
function renderFooter(footer) {
  // 1. CS 퀵메뉴 바 주입
  const csQuickList = document.getElementById("footerCsList");
  if (csQuickList && footer.csQuickNav) {
    csQuickList.innerHTML = footer.csQuickNav
      .map(item => `<li><a href="#">${item}</a></li>`).join("");
  }

  // 우측 3개 전화번호 박스 주입
  const csCallGroup = document.getElementById("footerCsCallGroup");
  if (csCallGroup && footer.csCallList) {
    csCallGroup.innerHTML = footer.csCallList.map(c => `
      <div class="cs-call-card">
        <div class="cs-icon">${c.icon}</div>
        <p class="cs-call-title">${c.title}</p>
        <p class="cs-call-num">${c.tel}</p>
        ${c.hasBtn ? '<button class="btn-cs-sub">지역별 직통 상담번호 안내</button>' : ''}
      </div>
    `).join("");
  }

  // 약관 링크 주입 (개인정보처리방침 강조 클래스 포함)
  const policyList = document.getElementById("footerPolicyList");
  if (policyList && footer.policyLinks) {
    policyList.innerHTML = footer.policyLinks.map(p => `
      <li><a href="${p.url}" class="${p.isHighlight ? 'highlight' : ''}">${p.title}</a></li>
    `).join("");
  }

  // 제휴 및 문의 이메일 목록 주입
  const emailList = document.getElementById("footerEmailList");
  if (emailList && footer.emails) {
    emailList.innerHTML = footer.emails.map(e => `
      <div><span>${e.type}</span> <a href="mailto:${e.addr}">${e.addr}</a></div>
    `).join("");
  }

  // 7개 공인 인증마크 주입
  const certGrid = document.getElementById("footerCertGrid");
  if (certGrid && footer.certMarks) {
    certGrid.innerHTML = footer.certMarks.map(m => `
      <div class="cert-card">
        <div class="cert-title">${m.title}</div>
        <div class="cert-sub">${m.sub}</div>
      </div>
    `).join("");
  }
}