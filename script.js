// Tiny, dependency-free progressive enhancement:
// - "whoosh" page-leave transition on internal nav links
// - keyboard: Enter/Space activates a focused finger (native <a> already
//   does this, this just keeps behavior consistent with click)
(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll('a[href^="/"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (reduceMotion) return; // let navigation happen instantly
      var href = link.getAttribute("href");
      if (!href || href.startsWith("//") || link.target === "_blank") return;

      e.preventDefault();
      document.body.classList.add("leaving");
      window.setTimeout(function () {
        window.location.href = href;
      }, 220);
    });
  });
})();
