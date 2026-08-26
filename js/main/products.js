// ================= 최근 상품 =================
export function renderRecentProducts(products) {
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
