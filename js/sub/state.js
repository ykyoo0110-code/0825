// 서브 페이지 가격/인원 상태
export let adultUnitPrice = 0;
export let childUnitPrice = 0;
export let countAdult = 1;
export let countChild = 0;

export function setPrices(adult, child) {
  adultUnitPrice = adult;
  childUnitPrice = child;
}
export function resetCounts() {
  countAdult = 1;
  countChild = 0;
}
export function setAdultCount(value) { countAdult = value; }
export function setChildCount(value) { countChild = value; }
