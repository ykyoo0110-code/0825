// ================= 타임특가 =================
export function renderTimeDeal(deal) {
  document.getElementById("dealThumb").src = deal.imageUrl;
  document.getElementById("dealTitle").textContent = deal.title;
  document.getElementById("dealDesc1").textContent = deal.desc1;
  document.getElementById("dealDesc2").textContent = deal.desc2;
  document.getElementById("dealDesc3").textContent = deal.desc3;
  document.getElementById("dealDiscountNotice").textContent = deal.discountNotice;
  document.getElementById("dealOriginPrice").textContent = `${deal.originPrice}원`;
  document.getElementById("dealSalePrice").textContent = `${deal.salePrice}원~`;
}

export function startTimeDealCountdown(totalSeconds) {
  let remain = totalSeconds;
  const timerDisplay = document.getElementById("dealTimer");

  function update() {
    const hours = String(Math.floor(remain / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((remain % 3600) / 60)).padStart(2, "0");
    const seconds = String(remain % 60).padStart(2, "0");
    timerDisplay.textContent = `타임특가 0일 ${hours}:${minutes}:${seconds} 남음`;
    if (remain > 0) remain--;
  }

  update();
  setInterval(update, 1000);
}
