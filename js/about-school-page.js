/* About School page helpers — ready to merge into js/main.js */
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

    /* Reveal animations for About School cards and blocks */
    var nodes = document.querySelectorAll(
      ".story-card, .mv-box, .reason-card, .ethic-card, .amenity-pill, .quote-card"
    );
    nodes.forEach(function (el) {
      if (!el.classList.contains("reveal")) {
        el.classList.add("reveal");
      }
    });

    if ("IntersectionObserver" in window && nodes.length) {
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
      nodes.forEach(function (el) {
        io.observe(el);
      });
    } else {
      nodes.forEach(function (el) {
        el.classList.add("show");
      });
    }
  });
})();