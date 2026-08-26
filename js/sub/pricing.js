import {
  adultUnitPrice,
  childUnitPrice,
  countAdult,
  countChild,
  setAdultCount,
  setChildCount
} from "./state.js";
import { safeSetText } from "./utils.js";

// ================= 인원/가격 계산 =================
export function setupQuantityListeners() {
  const btnAdultMinus = document.getElementById("btnAdultMinus");
  const btnAdultPlus = document.getElementById("btnAdultPlus");
  const btnChildMinus = document.getElementById("btnChildMinus");
  const btnChildPlus = document.getElementById("btnChildPlus");

  if (btnAdultMinus) {
    btnAdultMinus.onclick = () => {
      if (countAdult > 1) {
        setAdultCount(countAdult - 1);
        safeSetText("txtAdultCount", countAdult - 1);
        updateTotalCalculation();
      }
    };
  }

  if (btnAdultPlus) {
    btnAdultPlus.onclick = () => {
      setAdultCount(countAdult + 1);
      safeSetText("txtAdultCount", countAdult + 1);
      updateTotalCalculation();
    };
  }

  if (btnChildMinus) {
    btnChildMinus.onclick = () => {
      if (countChild > 0) {
        setChildCount(countChild - 1);
        safeSetText("txtChildCount", countChild - 1);
        updateTotalCalculation();
      }
    };
  }

  if (btnChildPlus) {
    btnChildPlus.onclick = () => {
      setChildCount(countChild + 1);
      safeSetText("txtChildCount", countChild + 1);
      updateTotalCalculation();
    };
  }
}

export function updateTotalCalculation() {
  const total = (countAdult * adultUnitPrice) + (countChild * childUnitPrice);
  safeSetText("totalPriceDisplay", `${total.toLocaleString()}원`);
}
