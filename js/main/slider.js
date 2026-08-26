import {
  VISIBLE_CARDS_COUNT,
  currentSlideIndex,
  totalBannersCount,
  autoSlideTimer,
  setSlideIndex,
  setBannerCount,
  setAutoSlideTimer
} from "./state.js";

// ================= 상단 배너 슬라이더 =================
export function initTopBannerSlider(banners) {
  setBannerCount(banners.length);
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
  setSlideIndex(currentSlideIndex + direction);

  if (currentSlideIndex > maxIndex) {
    setSlideIndex(0);
  } else if (currentSlideIndex < 0) {
    setSlideIndex(maxIndex);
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
  setAutoSlideTimer(setInterval(() => {
    moveSlide(1);
  }, 3500));
}

function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}
