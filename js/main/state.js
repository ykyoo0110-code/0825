// 메인 페이지 전역 상태
export const VISIBLE_CARDS_COUNT = 3;
export let currentSlideIndex = 0;
export let totalBannersCount = 0;
export let autoSlideTimer = null;

export function setSlideIndex(value) { currentSlideIndex = value; }
export function setBannerCount(value) { totalBannersCount = value; }
export function setAutoSlideTimer(value) { autoSlideTimer = value; }
