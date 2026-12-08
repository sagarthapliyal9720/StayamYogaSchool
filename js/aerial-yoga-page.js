/* Aerial Yoga page helpers — ready to merge into js/main.js */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    /* Smooth scroll for anchor links on this page */
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        var href = this.getAttribute("href");
        if (!href || href === "#") return;
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    /* Ensure page cards animate smoothly into view */
    var cards = document.querySelectorAll(
      ".pillar-card, .module-card, .routine-card, .spot-card, .tier-box, .focus-strip, .aerial-panel"
    );
    cards.forEach(function (node) {
      if (!node.classList.contains("reveal")) {
        node.classList.add("reveal");
      }
    });

    if ("IntersectionObserver" in window && cards.length) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      cards.forEach(function (node) {
        io.observe(node);
      });
    } else {
      cards.forEach(function (node) {
        node.classList.add("show");
      });
    }
  });
})();