// DOM 공통 유틸리티
export function safeSetText(id, text) {
  const el = document.getElementById(id);
  if (el && text !== undefined && text !== null) el.textContent = text;
}
