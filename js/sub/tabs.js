// ================= 상세 탭 스크롤 =================
export function setupStickyTabScroll() {
  const tabs = document.querySelectorAll(".tab-nav-btn");
  tabs.forEach(tab => {
    tab.onclick = (e) => {
      tabs.forEach(t => t.classList.remove("active"));
      e.currentTarget.classList.add("active");
      const targetId = e.currentTarget.getAttribute("data-target");
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const topPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 65;
        window.scrollTo({ top: topPosition, behavior: "smooth" });
      }
    };
  });
}
