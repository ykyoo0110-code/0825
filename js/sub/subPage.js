import { fallbackProductList } from "../data/fallbackProducts.js";
import { renderAll } from "./renderer.js";

// 서브 JSON 데이터 로드 → 실패하면 백업 데이터 사용
export async function initSubPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const targetId = parseInt(urlParams.get("id"), 10) || 1;

  try {
    const response = await fetch("subData.json");
    if (!response.ok) throw new Error("JSON 통신 에러");

    const data = await response.json();
    const productList = Array.isArray(data) ? data : [data];
    const targetProduct =
      productList.find(p => Number(p.id) === targetId) || productList[0];

    renderAll(targetProduct);
  } catch (error) {
    console.warn(`백업 데이터에서 id=${targetId} 상품을 렌더링합니다.`, error);
    const targetProduct =
      fallbackProductList.find(p => Number(p.id) === targetId) ||
      fallbackProductList[0];

    renderAll(targetProduct);
  }
}
