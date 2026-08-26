// ================= 원형 테마 =================
export function renderThemes(themes) {
  const container = document.getElementById("themeCircles");
  container.innerHTML = themes.map(t => `
    <div class="circle-item">
      <img src="${t.imageUrl}" alt="${t.name}">
      <div class="circle-overlay"></div>
      <span class="circle-text">${t.name}</span>
    </div>
  `).join("");
}
