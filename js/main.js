// =====================================================
// main.js
// 메인/서브 페이지에서 HTML이 불러오는 유일한 JS 진입점
// 각 기능은 관리하기 쉽도록 기능별 파일로 분리되어 있습니다.
// HTML에서는 아래 한 줄만 사용하세요.
// <script type="module" src="js/main.js"></script>
// =====================================================

import { initMainPage } from "./main/mainPage.js";
import { initSubPage } from "./sub/subPage.js";

document.addEventListener("DOMContentLoaded", () => {
  const isMainPage = !!document.getElementById("sliderTrack");
  const isSubPage = !!document.getElementById("mainGalleryImg");

  if (isMainPage) {
    initMainPage();
  }

  if (isSubPage) {
    initSubPage();
  }
});
