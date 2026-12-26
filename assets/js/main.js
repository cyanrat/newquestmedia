// JavaScript NewQuest Media.
// Sengaja minim: cuma tombol "Balik ke atas" di footer.
// Navigasi artikel dan halaman info sekarang halaman tersendiri,
// jadi tidak perlu JavaScript buat membuka/menutup apa pun.
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var toTop = document.getElementById("toTop");

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }
})();
