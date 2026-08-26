import { setPrices, resetCounts, adultUnitPrice, countAdult, countChild } from "./state.js";
import { safeSetText } from "./utils.js";
import { setupQuantityListeners, updateTotalCalculation } from "./pricing.js";
import { setupStickyTabScroll } from "./tabs.js";
import { changeMainImage } from "./gallery.js";

// 상품 전체 렌더링
export function renderAll(data) {
  setPrices(data.price?.adult || 0, data.price?.child || 0);
  resetCounts();

  safeSetText("breadcrumbCategory", data.category);
  safeSetText("productCode", `상품코드: ${data.productCode}`);
  safeSetText("productTitle", data.title);
  safeSetText("productSummary", data.summaryDesc);

  const mainImg = document.getElementById("mainGalleryImg");
  if (mainImg && data.mainImage) mainImg.src = data.mainImage;

  const thumbRow = document.getElementById("galleryThumbs");
  if (thumbRow && data.gallery) {
    thumbRow.innerHTML = data.gallery.map((imgUrl, idx) => `
      <div class="thumb-item ${idx === 0 ? "active" : ""}" data-image-url="${imgUrl}">
        <img src="${imgUrl}" alt="썸네일">
      </div>
    `).join("");

    thumbRow.querySelectorAll(".thumb-item").forEach(item => {
      item.addEventListener("click", () => changeMainImage(item.dataset.imageUrl, item));
    });
  }

  safeSetText("specAirline", data.flightInfo?.airline);
  safeSetText("specDeparture", data.flightInfo?.departure);
  safeSetText("specArrival", data.flightInfo?.arrival);
  safeSetText("specHotel", data.flightInfo?.hotel);

  const benefitList = document.getElementById("benefitList");
  if (benefitList && data.benefits) {
    benefitList.innerHTML = data.benefits.map(b => `<li>${b}</li>`).join("");
  }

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

  const incList = document.getElementById("inclusionList");
  if (incList && data.inclusions) {
    incList.innerHTML = data.inclusions.map(i => `<li>✓ ${i}</li>`).join("");
  }

  const excList = document.getElementById("exclusionList");
  if (excList && data.exclusions) {
    excList.innerHTML = data.exclusions.map(e => `<li>✕ ${e}</li>`).join("");
  }

  safeSetText("sideAdultPrice", `${adultUnitPrice.toLocaleString()}원`);
  safeSetText("txtAdultCount", countAdult);
  safeSetText("txtChildCount", countChild);

  setupQuantityListeners();
  updateTotalCalculation();
  setupStickyTabScroll();
}
