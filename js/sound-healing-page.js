/* Sound Healing page enhancements — ready to merge into js/main.js */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    /* Smooth scroll for same-page anchor links */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var targetId = this.getAttribute("href");
        if (!targetId || targetId === "#") return;
        var dest = document.querySelector(targetId);
        if (dest) {
          e.preventDefault();
          dest.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    /* Subtle reveal hook for sound-healing cards if .reveal is active */
    var cards = document.querySelectorAll(
      ".benefit-box, .level-card, .day-slot, .fee-card, .instrument-bar, .info-box"
    );
    cards.forEach(function (el) {
      if (!el.classList.contains("reveal")) {
        el.classList.add("reveal");
      }
    });

    if ("IntersectionObserver" in window && cards.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      cards.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      cards.forEach(function (el) {
        el.classList.add("show");
      });
    }
  });
})();