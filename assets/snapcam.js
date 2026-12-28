/* SnapCam landing: gallery tabs, lightbox, scroll reveal. */
(function () {
  "use strict";

  /* Tabs */
  var tabBtns = Array.prototype.slice.call(document.querySelectorAll(".tab-btn"));
  var panels = {};
  tabBtns.forEach(function (btn) {
    panels[btn.getAttribute("aria-controls")] = document.getElementById(btn.getAttribute("aria-controls"));
  });
  function selectTab(btn, focus) {
    tabBtns.forEach(function (b) {
      var on = b === btn;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      var panel = panels[b.getAttribute("aria-controls")];
      if (panel) panel.hidden = !on;
    });
    if (focus) btn.focus();
  }
  tabBtns.forEach(function (btn, i) {
    btn.addEventListener("click", function () { selectTab(btn, false); });
    btn.addEventListener("keydown", function (e) {
      var dir = document.documentElement.dir === "rtl" ? -1 : 1;
      var next = null;
      if (e.key === "ArrowRight") next = tabBtns[(i + dir + tabBtns.length) % tabBtns.length];
      if (e.key === "ArrowLeft") next = tabBtns[(i - dir + tabBtns.length) % tabBtns.length];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  /* Lightbox */
  var dialog = document.getElementById("lightbox");
  if (dialog && typeof dialog.showModal === "function") {
    var lbImg = dialog.querySelector(".lb-img-wrap img");
    var lbTitle = dialog.querySelector(".lb-head b");
    var lbSub = dialog.querySelector(".lb-head span");
    var cards = Array.prototype.slice.call(document.querySelectorAll(".shot-card"));
    var current = 0;

    function show(i) {
      current = (i + cards.length) % cards.length;
      var card = cards[current];
      var img = card.querySelector("img");
      lbImg.src = img.getAttribute("data-full") || img.src;
      lbImg.alt = img.alt;
      lbTitle.textContent = card.getAttribute("data-title") || "";
      lbSub.textContent = card.getAttribute("data-sub") || "";
    }
    cards.forEach(function (card, i) {
      card.addEventListener("click", function () { show(i); dialog.showModal(); });
    });
    dialog.querySelector(".lb-close").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    dialog.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", function (e) {
      var rtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight") show(current + (rtl ? -1 : 1));
      if (e.key === "ArrowLeft") show(current + (rtl ? 1 : -1));
      /* Esc closes natively */
    });
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
})();
