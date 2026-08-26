// ================= 갤러리 =================
export function changeMainImage(url, el) {
  const mainImg = document.getElementById("mainGalleryImg");
  if (mainImg) mainImg.src = url;
  document.querySelectorAll(".thumb-item").forEach(item => item.classList.remove("active"));
  if (el) el.classList.add("active");
}
