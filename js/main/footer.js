// ================= 푸터 =================
export function renderFooter(footer) {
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
