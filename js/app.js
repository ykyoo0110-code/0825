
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
function initTopBannerSlider(banners) {
  totalBannersCount = banners.length;
  const track = document.getElementById("sliderTrack");

  track.innerHTML = banners.map(b => `
    <article class="banner-card">
      <img src="${b.imageUrl}" alt="${b.title}">
      <div class="overlay"></div>
      <div class="banner-content">
        <p class="banner-tag">${b.tag}</p>
        <h3 class="banner-title">${b.title}</h3>
      </div>
    </article>
  `).join("");

  document.getElementById("btnPrev").addEventListener("click", () => {
    moveSlide(-1);
    resetAutoSlide();
  });

  document.getElementById("btnNext").addEventListener("click", () => {
    moveSlide(1);
    resetAutoSlide();
  });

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
function renderRecentProducts(products) {
  const container = document.getElementById("recentProducts");
  container.innerHTML = products.map(p => `
    <article class="p-card">
      <div class="p-thumb">
        <img src="${p.imageUrl}" alt="${p.title}">
        <span class="p-badge">${p.badge}</span>
      </div>
      <div class="p-info">
        <h4 class="p-title">${p.title}</h4>
        <p class="p-period">${p.period}</p>
        <p class="p-price">${p.price}<span>원</span></p>
      </div>
    </article>
  `).join("");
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