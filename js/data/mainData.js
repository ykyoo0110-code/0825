// 메인 JSON 데이터 로더
export async function loadMainData() {
  const response = await fetch("json/data.json");
  if (!response.ok) throw new Error(`HTTP 통신 에러: ${response.status}`);
  return response.json();
}
