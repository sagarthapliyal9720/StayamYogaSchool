/* Satyam Yoga School - main.js (one JS file for every page) */

/* ===== 1. SITE SETTINGS (edit once, changes on every page) ===== */
var SITE = {
  phone: "+91 97205 44184",
  phoneLink: "919720544184",
  email: "stayam@gmail.com",
  address: "Satyam Yoga School, Tapovan Road, near Laxman Jhula, Rishikesh, Uttarakhand 249192",
  /* Replace with the real campus tour video link */
  videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  videoPoster: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80"
};

/* ===== 1b. FOLDER SETTING ===== */
/* false = every .html file sits in the SAME folder as index.html (current setup)
   true  = index.html in the root, all other pages inside a /pages/ folder */
var USE_PAGES_FOLDER = false;
var IN_PAGES = USE_PAGES_FOLDER && location.pathname.replace(/\\/g, "/").indexOf("/pages/") !== -1;

function pageLink(file) {
  if (!USE_PAGES_FOLDER) return file;
  if (file === "index.html") return IN_PAGES ? "../index.html" : "index.html";
  return IN_PAGES ? file : "pages/" + file;
}

/* Rewrites every local href="something.html" in a block of HTML */
function fixLinks(html) {
  return html.replace(/href="([a-z0-9\-]+\.html)(#[\w-]*)?"/g, function (m, file, hash) {
    return 'href="' + pageLink(file) + (hash || "") + '"';
  });
}

/* Home page slider & reveal helpers */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var carouselEl = document.getElementById("teachersCarousel");
    if (carouselEl && window.bootstrap && bootstrap.Carousel) {
      bootstrap.Carousel.getOrCreateInstance(carouselEl, {
        interval: 5500,
        ride: "carousel",
        pause: "hover"
      });
    }

    var homeCards = document.querySelectorAll(
      ".course-card, .mini-card, .teacher-slide-card, .yt-card, .g-review-card, .google-summary-bar"
    );
    homeCards.forEach(function (item) {
      if (!item.classList.contains("reveal")) {
        item.classList.add("reveal");
      }
    });

    if ("IntersectionObserver" in window && homeCards.length) {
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
      homeCards.forEach(function (item) {
        observer.observe(item);
      });
    } else {
      homeCards.forEach(function (item) {
        item.classList.add("show");
      });
    }
  });
})();

/* ===== 2. SHARED HTML: HEADER, FOOTER, POPUPS ===== */
var LOTUS = '<svg viewBox="0 0 32 32" width="24" height="24" fill="#fff" aria-hidden="true"><path d="M16 4c2.600 3.200 4 6.300 4 9.300 0 3-1.600 5.600-4 7.700-2.400-2.100-4-4.700-4-7.700C12 10.300 13.400 7.200 16 4zM5 12c3.200.4 5.800 1.700 7.600 3.800-.6 2.800-2.400 5-5.200 6.400C4.700 20.900 3.600 17.200 5 12zm22 0c1.400 5.200.3 8.900-2.400 10.200-2.800-1.400-4.600-3.600-5.200-6.400 1.800-2.100 4.400-3.400 7.600-3.800zM16 23c3 0 6 .9 8.600 2.600-2.400 1.800-5.300 2.600-8.600 2.600s-6.200-.8-8.600-2.600C10 23.900 13 23 16 23z"/></svg>';

var HEADER_HTML =
'<div class="topbar d-none d-md-block"><div class="container d-flex justify-content-between flex-wrap">' +
  '<span>New batch starts every month. Admissions open.</span>' +
  '<span><a href="tel:+' + SITE.phoneLink + '">' + SITE.phone + '</a><span class="sep">|</span><a href="mailto:' + SITE.email + '">' + SITE.email + '</a></span>' +
'</div></div>' +
'<header id="header"><nav class="navbar navbar-expand-lg"><div class="container">' +
  '<a class="navbar-brand logo" href="index.html"><span class="logo-mark">' + LOTUS + '</span><span><span class="name">Satyam</span><small>YOGA SCHOOL</small></span></a>' +
  '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Toggle menu"><span class="navbar-toggler-icon"></span></button>' +
  '<div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav ms-auto align-items-lg-center">' +
    '<li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>' +
    '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">About</a><ul class="dropdown-menu">' +
      '<li><a class="dropdown-item" href="about-school.html">About School</a></li>' +
      '<li><a class="dropdown-item" href="teachers.html">Our Yoga Teachers</a></li>' +
      '<li><a class="dropdown-item" href="food-accommodation.html">Food and Accommodation</a></li>' +
      '<li><a class="dropdown-item" href="faq.html">FAQ</a></li>' +
      '<li><a class="dropdown-item" href="payment.html">Payment</a></li></ul></li>' +
    '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Courses</a><ul class="dropdown-menu">' +
      '<li><a class="dropdown-item" href="100-hour-yoga-teacher-training.html">100 Hour Teacher Training Course</a></li>' +
      '<li><a class="dropdown-item" href="200-hour-yoga-teacher-training.html">200 Hour Yoga Teacher Training Course</a></li>' +
      '<li><a class="dropdown-item" href="300-hour-yoga-teacher-training.html">300 Hour Yoga Teacher Training Course</a></li>' +
      '<li><a class="dropdown-item" href="500-hour-yoga-teacher-training.html">500 Hour Yoga Teacher Training Course</a></li></ul></li>' +
    '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Short Courses</a><ul class="dropdown-menu">' +
      '<li><a class="dropdown-item" href="sound-healing-course.html">Sound Healing Course</a></li>' +
      '<li><a class="dropdown-item" href="aerial-yoga-teacher-training.html">Aerial Yoga Teacher Training Course</a></li></ul></li>' +
    '<li class="nav-item"><a class="nav-link" href="retreat.html">Retreat</a></li>' +
    '<li class="nav-item"><a class="nav-link" href="gallery.html">Gallery</a></li>' +
    '<li class="nav-item"><a class="nav-link" href="contact.html">Contact Us</a></li>' +
    '<li class="nav-item ms-lg-3 nav-cta"><button class="btn btn-theme" data-bs-toggle="modal" data-bs-target="#enquiryModal">Enquiry Now</button></li>' +
  '</ul></div></div></nav></header>';

var FOOTER_HTML =
'<svg class="footer-wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30C240 70 480 0 720 25S1200 60 1440 20V60H0Z" fill="#fbeeea"/></svg>' +
'<footer id="footer"><div class="container">' +

  /* Footer part 1: call to action */
  '<div class="f-cta"><div><h3>Begin your yoga journey in Rishikesh</h3><p>New batches start on the 1st of every month. Seats are limited to 15 students.</p></div>' +
    '<div class="f-cta-btns"><button class="btn btn-theme" data-bs-toggle="modal" data-bs-target="#enquiryModal">Send Enquiry</button>' +
    '<a class="btn btn-outline-theme" href="https://wa.me/' + SITE.phoneLink + '?text=Hello%20Satyam%20Yoga%20School" target="_blank" rel="noopener">WhatsApp Us</a></div></div>' +

  /* Footer part 2: trust strip */
  '<ul class="f-trust">' +
    '<li><b>✦</b><span><strong>Small Batches</strong>Maximum 15 students</span></li>' +
    '<li><b>✦</b><span><strong>Sattvic Meals</strong>Three fresh meals daily</span></li>' +
    '<li><b>✦</b><span><strong>Expert Faculty</strong>60+ years of combined practice</span></li>' +
    '<li><b>✦</b><span><strong>Peaceful Location</strong>Tapovan, Rishikesh</span></li>' +
  '</ul>' +

  /* Footer part 3: link columns */
  '<div class="row g-4">' +
    '<div class="col-lg-3"><a class="logo mb-3" href="index.html"><span class="logo-mark">' + LOTUS + '</span><span><span class="name">Satyam</span><small>YOGA SCHOOL</small></span></a>' +
      '<p>A calm, welcoming school where tradition meets modern teaching. Learn, heal and grow beside the Ganga.</p></div>' +
    '<div class="col-6 col-lg-2"><h3>Explore</h3><ul class="f-links"><li><a href="index.html">Home</a></li><li><a href="about-school.html">About School</a></li><li><a href="teachers.html">Our Teachers</a></li><li><a href="food-accommodation.html">Food and Stay</a></li><li><a href="gallery.html">Gallery</a></li><li><a href="retreat.html">Retreat</a></li><li><a href="contact.html">Contact Us</a></li></ul></div>' +
    '<div class="col-6 col-lg-3"><h3>Our Courses</h3><ul class="f-links"><li><a href="100-hour-yoga-teacher-training.html">100 Hour Teacher Training</a></li><li><a href="200-hour-yoga-teacher-training.html">200 Hour Teacher Training</a></li><li><a href="300-hour-yoga-teacher-training.html">300 Hour Teacher Training</a></li><li><a href="500-hour-yoga-teacher-training.html">500 Hour Teacher Training</a></li><li><a href="sound-healing-course.html">Sound Healing Course</a></li><li><a href="aerial-yoga-teacher-training.html">Aerial Yoga Training</a></li></ul></div>' +
    '<div class="col-lg-4"><h3>Get in Touch</h3><ul class="f-links f-contact">' +
      '<li><span class="f-ico">☎</span><a href="tel:+' + SITE.phoneLink + '">' + SITE.phone + '</a></li>' +
      '<li><span class="f-ico">✉</span><a href="mailto:' + SITE.email + '">' + SITE.email + '</a></li>' +
      '<li><span class="f-ico">⚲</span><span>' + SITE.address + '<br><a class="f-more" href="contact.html#map">View on map</a></span></li>' +
      '<li><span class="f-ico">◷</span><span>Mon to Sat: 8 AM to 8 PM<br>Sunday: 10 AM to 6 PM (IST)</span></li></ul></div>' +
  '</div></div>' +

  /* Footer part 4: bottom bar */
  '<div class="f-bottom"><div class="container d-flex justify-content-between align-items-center flex-wrap gap-2">' +
    '<span>© 2026 Satyam Yoga School, Rishikesh. All rights reserved.</span>' +
    '<span class="f-bottom-links"><a href="faq.html">FAQ</a><a href="payment.html">Payment</a><a href="contact.html">Contact</a><button type="button" id="toTop" aria-label="Back to top">Back to top ↑</button></span>' +
  '</div></div></footer>';

var EXTRAS_HTML =
'<a class="wa-btn" href="https://wa.me/' + SITE.phoneLink + '?text=Hello%20Satyam%20Yoga%20School" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M16 3C9 3 3.400 8.600 3.400 15.500c0 2.400.7 4.700 1.900 6.600L3.200 29l7.100-2.100a12.600 12.600 0 0 0 5.700 1.400c7 0 12.600-5.600 12.600-12.500S23 3 16 3zm0 22.800c-1.900 0-3.700-.5-5.300-1.500l-.4-.2-4.200 1.200 1.300-4-.3-.4a10.200 10.200 0 0 1-1.600-5.400C5.500 9.900 10.200 5.300 16 5.300s10.500 4.600 10.500 10.300S21.800 25.800 16 25.800zm5.700-7.600c-.3-.2-1.900-.9-2.200-1s-.5-.2-.7.200-.8 1-1 1.200-.4.200-.7 0a8.600 8.600 0 0 1-4.300-3.700c-.3-.6.300-.5.900-1.700.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400s-1.200 1.200-1.200 2.800 1.200 3.300 1.400 3.500 2.400 3.600 5.800 5c2.200.9 3 .9 4 .8.600-.1 1.900-.8 2.200-1.600s.3-1.400.2-1.600-.3-.3-.6-.4z"/></svg></a>' +
'<button class="enquiry-float" data-bs-toggle="modal" data-bs-target="#enquiryModal">Enquiry Now</button>' +
'<div class="modal fade" id="enquiryModal" tabindex="-1" aria-labelledby="enquiryTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg"><div class="modal-content enroll-modal-content">' +
  '<div class="modal-header enroll-modal-header"><p class="modal-title h3" id="enquiryTitle">Satyam Yoga School \u2013 Enrollment Form</p><button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button></div>' +
  '<div class="modal-body enroll-modal-body"><form id="enquiryForm" novalidate>' +
    '<div class="row g-3">' +
      '<div class="col-md-6"><label for="eName" class="form-label"><span class="f-field-ico" aria-hidden="true">👤</span>Full Name</label><input type="text" class="form-control" id="eName" placeholder="Your Name" required></div>' +
      '<div class="col-md-6"><label for="eEmail" class="form-label"><span class="f-field-ico" aria-hidden="true">✉</span>Email</label><input type="email" class="form-control" id="eEmail" placeholder="Email Address" required></div>' +
      '<div class="col-md-6"><label for="eCourse" class="form-label"><span class="f-field-ico" aria-hidden="true">📚</span>Select Course</label><select class="form-select" id="eCourse"><option value="" selected disabled>Select Course</option><option>100 Hour Teacher Training</option><option>200 Hour Teacher Training</option><option>300 Hour Teacher Training</option><option>500 Hour Teacher Training</option><option>Sound Healing Course</option><option>Aerial Yoga Teacher Training</option><option>5, 7 and 10 Day Retreat</option></select></div>' +
      '<div class="col-md-6"><label for="eCountry" class="form-label"><span class="f-field-ico" aria-hidden="true">🌏</span>Country</label><input type="text" class="form-control" id="eCountry" placeholder="Country Name"></div>' +
      '<div class="col-md-6"><label for="ePhone" class="form-label"><span class="f-field-ico" aria-hidden="true">☎</span>Mobile Number</label><input type="tel" class="form-control" id="ePhone" placeholder="Mobile Number" required></div>' +
      '<div class="col-md-6"><label for="eWhatsapp" class="form-label"><span class="f-field-ico" aria-hidden="true">💬</span>WhatsApp Number</label><input type="tel" class="form-control" id="eWhatsapp" placeholder="WhatsApp Number"></div>' +
      '<div class="col-12"><label for="eMsg" class="form-label"><span class="f-field-ico" aria-hidden="true">✎</span>Remark Message</label><textarea class="form-control" id="eMsg" rows="3" placeholder="Your Message"></textarea></div>' +
      '<div class="col-12"><label for="eSource" class="form-label"><span class="f-field-ico" aria-hidden="true">📣</span>Where did you hear about us?</label><select class="form-select" id="eSource"><option value="Google Search" selected>Google Search</option><option>Instagram</option><option>YouTube</option><option>Facebook</option><option>Friend / Alumni Referral</option><option>Other</option></select></div>' +
    '</div>' +
    '<div class="enroll-actions"><button type="submit" class="btn btn-theme enroll-btn-primary">➤ Enroll Now</button><a href="' + pageLink("payment.html") + '" class="enroll-btn-pay">💳 Pay Now</a></div>' +
    '<p class="form-note" id="formNote" role="status"></p>' +
  '</form></div></div></div></div>' +
'<div class="modal fade" id="videoModal" tabindex="-1" aria-label="Campus tour video" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-lg"><div class="modal-content">' +
  '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
  '<video id="tourVideo" controls playsinline preload="none" poster="' + SITE.videoPoster + '"></video></div></div></div>';

/* ===== 3. INJECT SHARED PARTS ===== */
(function () {
  var h = document.getElementById("site-header");
  var f = document.getElementById("site-footer");
  if (h) h.innerHTML = fixLinks(HEADER_HTML);
  if (f) f.innerHTML = fixLinks(FOOTER_HTML);
  var wrap = document.createElement("div");
  wrap.innerHTML = fixLinks(EXTRAS_HTML);
  while (wrap.firstChild) document.body.appendChild(wrap.firstChild);

  /* Highlight the current page in the menu */
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#menu a[href]").forEach(function (a) {
    if (a.getAttribute("href").split("/").pop() === page) {
      a.classList.add("active");
      var parent = a.closest(".dropdown");
      if (parent) parent.querySelector(".nav-link").classList.add("active");
    }
  });
})();

/* ===== 4. PAGE BEHAVIOUR ===== */
document.addEventListener("DOMContentLoaded", function () {

  /* Header shadow on scroll */
  var header = document.getElementById("header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll);
  onScroll();

  /* Counter animation */
  document.querySelectorAll(".counter").forEach(function (el) {
    var target = parseFloat(el.dataset.target), suffix = el.dataset.suffix || "", dec = target % 1 !== 0, start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1500, 1), v = target * p;
      el.textContent = (dec ? v.toFixed(1) : Math.floor(v)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });

  /* Reveal on scroll */
  var items = document.querySelectorAll(".section-head, .course-card, .feature, .step, .split, .teacher, .review, .cta-box, .founder-msg, .founder-photo, .reveal-item, .hours, "
    + ".story-card, .mv-box, .reason-card, .ethic-card, .amenity-pill, .quote-card, " /* About School page */
    + ".pillar-card, .module-card, .routine-card, .spot-card, .tier-box, .focus-strip, .aerial-panel"); /* Aerial Yoga page */
  items.forEach(function (t) { t.classList.add("reveal"); });
  function fillBars(box) {
    box.querySelectorAll(".bar i[data-w]").forEach(function (b) { b.style.width = (b.dataset.w / 75 * 100) + "%"; });
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("show"); fillBars(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    items.forEach(function (t) { io.observe(t); });
  } else { items.forEach(function (t) { t.classList.add("show"); fillBars(t); }); }

  /* Smooth scroll for in-page anchor links (all pages) */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      if (!href || href === "#") return;
      var target = document.querySelector(href);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth", block: "start" }); }
    });
  });

  /* Theme-aware active state when clicking course / sub-heading items */
  var themeSelectable = document.querySelectorAll(
    ".course-card h3, .mini-card, .card-link, .accordion-button, .filter-btn"
  );
  themeSelectable.forEach(function (el) {
    el.addEventListener("click", function () {
      themeSelectable.forEach(function (other) { other.classList.remove("theme-selected"); });
      el.classList.add("theme-selected");
    });
  });

  /* Syllabus: expand or collapse every module */
  var toggleAll = document.getElementById("toggleAll");
  if (toggleAll) {
    var open = false;
    toggleAll.addEventListener("click", function () {
      open = !open;
      document.querySelectorAll("#modules .accordion-collapse").forEach(function (c) {
        var inst = bootstrap.Collapse.getOrCreateInstance(c, { toggle: false });
        if (open) { inst.show(); } else { inst.hide(); }
      });
      toggleAll.textContent = open ? "Collapse All Modules" : "Expand All Modules";
    });
  }

  /* Buttons with data-course / data-batch pre-fill the enrollment popup */
  document.querySelectorAll("[data-course]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sel = document.getElementById("eCourse"), msg = document.getElementById("eMsg");
      if (sel) {
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].text === btn.dataset.course || sel.options[i].value === btn.dataset.course) {
            sel.selectedIndex = i;
            break;
          }
        }
      }
      if (msg) msg.value = btn.dataset.batch ? "I would like to join the batch: " + btn.dataset.batch : "";
    });
  });

  /* Teachers page: filter cards by subject */
  var filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.dataset.filter;
      filterBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
      document.querySelectorAll(".t-col").forEach(function (col) {
        var skills = (col.dataset.skills || "").split(" ");
        col.classList.toggle("is-hidden", f !== "all" && skills.indexOf(f) === -1);
      });
    });
  });

  /* Teachers page: change the profile button label when opened or closed */
  document.querySelectorAll(".profile-more").forEach(function (box) {
    var toggle = document.querySelector('[data-bs-target="#' + box.id + '"]');
    box.addEventListener("show.bs.collapse", function () { if (toggle) toggle.textContent = "Hide profile"; });
    box.addEventListener("hide.bs.collapse", function () { if (toggle) toggle.textContent = "Read full profile"; });
  });

  /* Contact page: show whether the office is open (India time, whatever the visitor's timezone) */
  var openStatus = document.querySelector(".open-status");
  if (openStatus) {
    var nowD = new Date();
    var ist = new Date(nowD.getTime() + nowD.getTimezoneOffset() * 60000 + 5.5 * 3600000);
    var dow = ist.getDay(), hr = ist.getHours() + ist.getMinutes() / 60;
    var isOpen = dow === 0 ? (hr >= 10 && hr < 18) : (hr >= 8 && hr < 20);
    openStatus.textContent = isOpen ? "We are online now. Expect a quick reply." : "We are offline right now. We will reply when the office opens.";
    openStatus.classList.toggle("is-open", isOpen);
  }

  /* Contact page: validate form, then send by WhatsApp or by email */
 /* Contact page: validate form, then send by WhatsApp or by email */
  var cForm = document.getElementById("contactForm");
  if (cForm) {
    var cNote = document.getElementById("cNote");
    function readContact() {
      var f = {
        name: document.getElementById("cName"),
        email: document.getElementById("cEmail"),
        course: document.getElementById("cCourse"),
        country: document.getElementById("cCountry"),
        phone: document.getElementById("cPhone"),
        whatsapp: document.getElementById("cWhatsapp"),
        msg: document.getElementById("cMsg"),
        source: document.getElementById("cSource"),
        consent: document.getElementById("cConsent")
      };
      var ok = true;
      [f.name, f.email, f.course, f.phone, f.msg, f.consent].forEach(function (el) {
        if (el) el.classList.remove("is-invalid");
      });

      if (!f.name || f.name.value.trim().length < 2) { if (f.name) f.name.classList.add("is-invalid"); ok = false; }
      if (!f.email || !/^\S+@\S+\.\S+$/.test(f.email.value.trim())) { if (f.email) f.email.classList.add("is-invalid"); ok = false; }
      if (!f.course || !f.course.value) { if (f.course) f.course.classList.add("is-invalid"); ok = false; }
      if (!f.phone || !/^[0-9+\-\s]{8,15}$/.test(f.phone.value.trim())) { if (f.phone) f.phone.classList.add("is-invalid"); ok = false; }
      if (!f.msg || f.msg.value.trim().length < 5) { if (f.msg) f.msg.classList.add("is-invalid"); ok = false; }
      if (!f.consent || !f.consent.checked) { if (f.consent) f.consent.classList.add("is-invalid"); ok = false; }

      if (!ok) {
        if (cNote) cNote.textContent = "Please fill in all required fields and check the consent box.";
        return null;
      }

      var phoneVal = f.phone.value.trim();
      var waVal = (f.whatsapp && f.whatsapp.value.trim()) ? f.whatsapp.value.trim() : phoneVal;

      return "Hello Satyam Yoga School,\n" +
        "Name: " + f.name.value.trim() + "\n" +
        "Email: " + f.email.value.trim() + "\n" +
        "Course: " + f.course.value + "\n" +
        "Country: " + (f.country && f.country.value.trim() ? f.country.value.trim() : "-") + "\n" +
        "Mobile: " + phoneVal + "\n" +
        "WhatsApp: " + waVal + "\n" +
        "Heard via: " + (f.source && f.source.value ? f.source.value : "-") + "\n" +
        "Message: " + f.msg.value.trim();
    }

    cForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = readContact();
      if (!text) return;
      window.open("https://wa.me/" + SITE.phoneLink + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      if (cNote) cNote.textContent = "Thank you! Opening WhatsApp with your message.";
      cForm.reset();
    });

    var cEmailBtn = document.getElementById("cEmailBtn");
    if (cEmailBtn) {
      cEmailBtn.addEventListener("click", function () {
        var text = readContact();
        if (!text) return;
        window.location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Website Enquiry - Satyam Yoga School") + "&body=" + encodeURIComponent(text);
        if (cNote) cNote.textContent = "Your email app should open with your message ready to send.";
      });
    }
  }

  /* Footer: back to top button */
  var toTop = document.getElementById("toTop");
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* Broken image fallback */
  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () {
      img.style.background = "linear-gradient(135deg,#b6483d,#f3c9c1)";
      img.removeAttribute("src");
    });
  });

  /* Video popup: load on open, stop on close */
  var vm = document.getElementById("videoModal"), vid = document.getElementById("tourVideo");
  if (vm && vid) {
    vm.addEventListener("show.bs.modal", function () { vid.src = SITE.videoUrl; });
    vm.addEventListener("shown.bs.modal", function () { var p = vid.play(); if (p && p.catch) p.catch(function () {}); });
    vm.addEventListener("hidden.bs.modal", function () { vid.pause(); vid.removeAttribute("src"); vid.load(); });
  }

  /* Enrollment form: validate, then open WhatsApp with the details */
  var form = document.getElementById("enquiryForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = document.getElementById("eName"),
          em = document.getElementById("eEmail"),
          co = document.getElementById("eCourse"),
          ct = document.getElementById("eCountry"),
          ph = document.getElementById("ePhone"),
          wa = document.getElementById("eWhatsapp"),
          msgBox = document.getElementById("eMsg"),
          src = document.getElementById("eSource"),
          note = document.getElementById("formNote"),
          ok = true;

      [n, em, co, ph].forEach(function (f) { if (f) f.classList.remove("is-invalid"); });
      if (n.value.trim().length < 2) { n.classList.add("is-invalid"); ok = false; }
      if (!/^\S+@\S+\.\S+$/.test(em.value.trim())) { em.classList.add("is-invalid"); ok = false; }
      if (!co.value) { co.classList.add("is-invalid"); ok = false; }
      if (!/^[0-9+\-\s]{8,15}$/.test(ph.value.trim())) { ph.classList.add("is-invalid"); ok = false; }
      if (!ok) { note.textContent = "Please fill in the required fields properly."; return; }

      var msg = "Hello Satyam Yoga School,\n" +
        "Name: " + n.value.trim() + "\n" +
        "Email: " + em.value.trim() + "\n" +
        "Course: " + co.value + "\n" +
        "Country: " + (ct && ct.value.trim() ? ct.value.trim() : "-") + "\n" +
        "Mobile: " + ph.value.trim() + "\n" +
        "WhatsApp: " + (wa && wa.value.trim() ? wa.value.trim() : ph.value.trim()) + "\n" +
        "Heard via: " + (src ? src.value : "-") + "\n" +
        "Remark: " + (msgBox && msgBox.value.trim() ? msgBox.value.trim() : "-");

      window.open("https://wa.me/" + SITE.phoneLink + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      note.textContent = "Thank you! Opening WhatsApp with your enrollment details.";
      form.reset();
    });
  }
});