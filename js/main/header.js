// ================= 헤더 =================
export function renderHeader(header) {
  document.getElementById("topNavList").innerHTML = header.topNav
    .map(item => `<li><a href="#">${item}</a></li>`).join("");
  
  document.getElementById("searchInput").placeholder = header.searchPlaceholder;
  
  document.getElementById("quickLinks").innerHTML = header.quickLinks
    .map(item => `<a href="#">${item}</a>`).join('<span style="color:#ddd; margin:0 4px;">·</span>');
  
  document.getElementById("gnbList").innerHTML = header.gnb
    .map(item => `<li><a href="#">${item}</a></li>`).join("");
}
