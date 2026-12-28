(function () {
  "use strict";

  // If Hamid's real UI screenshots have not been added yet, remove the broken
  // image layer and leave the clearly labelled placeholder visible.
  document.querySelectorAll("img[data-ui-screenshot]").forEach(function (img) {
    img.addEventListener("error", function () { img.remove(); }, { once: true });
    if (img.complete && img.naturalWidth === 0) img.remove();
  });

  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (item) { item.classList.add("visible"); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (item) { observer.observe(item); });
})();
