import { loadMainData } from "../data/mainData.js";
import { renderHeader } from "./header.js";
import { initTopBannerSlider } from "./slider.js";
import { renderRecentProducts } from "./products.js";
import { renderTimeDeal, startTimeDealCountdown } from "./deal.js";
import { renderThemes } from "./themes.js";
import { renderFooter } from "./footer.js";

// 메인 페이지 초기화
export async function initMainPage() {
  try {
    const data = await loadMainData();

    renderHeader(data.header);
    initTopBannerSlider(data.topBanners);
    renderRecentProducts(data.recentProducts);
    renderTimeDeal(data.timeDeal);
    startTimeDealCountdown(data.timeDeal.targetSeconds);
    renderThemes(data.themes);

    if (data.footer) renderFooter(data.footer);
  } catch (error) {
    console.error("메인 데이터 로드 실패:", error);
  }
}
