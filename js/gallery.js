// Screenshot galleries: the ‹ › buttons slide the row one screenshot at a time.
// Swiping, trackpads and the keyboard still scroll it as usual. Without JavaScript the arrows stay hidden.
document.querySelectorAll(".gallery").forEach(function (gallery) {
  var row = gallery.querySelector(".screens");
  var prev = gallery.querySelector(".gallery-arrow.prev");
  var next = gallery.querySelector(".gallery-arrow.next");
  if (!row || !prev || !next) return;

  function step() {
    var first = row.querySelector("img");
    var gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    return first ? first.getBoundingClientRect().width + gap : row.clientWidth * 0.8;
  }

  // Hide an arrow when there's nothing more in that direction.
  function update() {
    var max = row.scrollWidth - row.clientWidth;
    prev.disabled = row.scrollLeft <= 2;
    next.disabled = row.scrollLeft >= max - 2;
  }

  prev.addEventListener("click", function () { row.scrollBy({ left: -step() }); });
  next.addEventListener("click", function () { row.scrollBy({ left: step() }); });
  row.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("load", update);

  prev.hidden = false;
  next.hidden = false;
  update();
});
