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

/* Populates #eCountry and #cCountry with Popular + All Countries groups */
function populateCountrySelect(selectEl, placeholderText) {
  if (!selectEl || selectEl.tagName !== "SELECT") return;
  if (selectEl.dataset.populated === "true") return;

  var regionCodes = [
    "AF","AX","AL","DZ","AS","AD","AO","AI","AQ","AG","AR","AM","AW","AU","AT","AZ",
    "BS","BH","BD","BB","BY","BE","BZ","BJ","BM","BT","BO","BQ","BA","BW","BV","BR",
    "IO","BN","BG","BF","BI","CV","KH","CM","CA","KY","CF","TD","CL","CN","CX","CC",
    "CO","KM","CG","CD","CK","CR","CI","HR","CU","CW","CY","CZ","DK","DJ","DM","DO",
    "EC","EG","SV","GQ","ER","EE","SZ","ET","FK","FO","FJ","FI","FR","GF","PF","TF",
    "GA","GM","GE","DE","GH","GI","GR","GL","GD","GP","GU","GT","GG","GN","GW","GY",
    "HT","HM","VA","HN","HK","HU","IS","IN","ID","IR","IQ","IE","IM","IL","IT","JM",
    "JP","JE","JO","KZ","KE","KI","KP","KR","KW","KG","LA","LV","LB","LS","LR","LY",
    "LI","LT","LU","MO","MG","MW","MY","MV","ML","MT","MH","MQ","MR","MU","YT","MX",
    "FM","MD","MC","MN","ME","MS","MA","MZ","MM","NA","NR","NP","NL","NC","NZ","NI",
    "NE","NG","NU","NF","MK","MP","NO","OM","PK","PW","PS","PA","PG","PY","PE","PH",
    "PN","PL","PT","PR","QA","RE","RO","RU","RW","BL","SH","KN","LC","MF","PM","VC",
    "WS","SM","ST","SA","SN","RS","SC","SL","SG","SX","SK","SI","SB","SO","ZA","GS",
    "SS","ES","LK","SD","SR","SJ","SE","CH","SY","TW","TJ","TZ","TH","TL","TG","TK",
    "TO","TT","TN","TR","TM","TC","TV","UG","UA","AE","GB","US","UM","UY","UZ","VU",
    "VE","VN","VG","VI","WF","EH","YE","ZM","ZW"
  ];

  var featuredCodes = ["IN", "US", "GB", "CA", "AU", "DE", "FR", "ES", "NL"];
  var displayNames = (typeof Intl !== "undefined" && Intl.DisplayNames)
    ? new Intl.DisplayNames(["en"], { type: "region" })
    : null;

  var allCountries = regionCodes
    .map(function (code) {
      var name = displayNames ? displayNames.of(code) : code;
      return { code: code, name: name || code };
    })
    .filter(function (item) {
      return item.name && item.name !== item.code;
    });

  allCountries.sort(function (a, b) {
    return a.name.localeCompare(b.name);
  });

  selectEl.innerHTML = "";

  var defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.selected = true;
  defaultOpt.disabled = true;
  defaultOpt.textContent = placeholderText || "Select Country";
  selectEl.appendChild(defaultOpt);

  function appendOption(name, groupEl) {
    var opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    (groupEl || selectEl).appendChild(opt);
  }

  var popularGroup = document.createElement("optgroup");
  popularGroup.label = "Popular";
  featuredCodes.forEach(function (code) {
    var match = allCountries.find(function (c) { return c.code === code; });
    if (match) appendOption(match.name, popularGroup);
  });
  selectEl.appendChild(popularGroup);

  var allGroup = document.createElement("optgroup");
  allGroup.label = "All Countries";
  allCountries.forEach(function (item) {
    appendOption(item.name, allGroup);
  });
  selectEl.appendChild(allGroup);

  selectEl.dataset.populated = "true";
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

/* ===== 2a. ICONS AND SOCIAL LINKS (used by the top bar and the footer) ===== */
/* Replace these three links with the real social media pages (same links as the home page social section) */
var SOCIAL = {
  facebook: "https://www.facebook.com/satyamyogaschoolrishikesh/",
  instagram: "https://www.instagram.com/satyamyogaschool_rishikesh/",
  youtube: "https://www.youtube.com/@satyamyogaschoolrishikesh"
};

/* Line icons (24x24, drawn with currentColor so CSS controls the colour) */
var ICONS = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  coffee: '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
  sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
  chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  wind: '<path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  card: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'
};
function ic(name, size) {
  size = size || 16;
  return '<svg class="ic" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + '</svg>';
}

/* Brand logos (same shapes as the home page social section) */
var SOCIAL_ICONS = {
  facebook: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V22h3.2z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>'
};
function socialLinks() {
  var names = { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube" }, out = "";
  Object.keys(names).forEach(function (k) {
    out += '<a href="' + SOCIAL[k] + '" target="_blank" rel="noopener noreferrer" aria-label="' + names[k] + '" title="' + names[k] + '">' + SOCIAL_ICONS[k] + '</a>';
  });
  return out;
}

var HEADER_HTML =
'<div class="topbar d-none d-md-block"><div class="container d-flex justify-content-between flex-wrap">' +
  '<span>New batch starts every month. Admissions open.</span>' +
  '<span class="top-right"><a href="tel:+' + SITE.phoneLink + '">' + ic('phone', 14) + SITE.phone + '</a><span class="sep">|</span><a href="mailto:' + SITE.email + '">' + ic('mail', 14) + SITE.email + '</a><span class="sep">|</span><span class="top-social" aria-label="Follow us on social media">' + socialLinks() + '</span></span>' +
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
      '<p>A calm, welcoming school where tradition meets modern teaching. Learn, heal and grow beside the Ganga.</p>' +
      '<div class="f-social"><span class="f-follow">Follow us</span>' + socialLinks() + '</div></div>' +
    '<div class="col-6 col-lg-2"><h3>Explore</h3><ul class="f-links"><li><a href="index.html">' + ic('home') + 'Home</a></li><li><a href="about-school.html">' + ic('info') + 'About School</a></li><li><a href="teachers.html">' + ic('user') + 'Our Teachers</a></li><li><a href="food-accommodation.html">' + ic('coffee') + 'Food and Stay</a></li><li><a href="gallery.html">' + ic('image') + 'Gallery</a></li><li><a href="retreat.html">' + ic('sun') + 'Retreat</a></li><li><a href="payment-policy.html">' + ic('shield') + 'Payment Policy</a></li><li><a href="contact.html">' + ic('chat') + 'Contact Us</a></li></ul></div>' +
    '<div class="col-6 col-lg-3"><h3>Our Courses</h3><ul class="f-links"><li><a href="100-hour-yoga-teacher-training.html">' + ic('leaf') + '100 Hour Teacher Training</a></li><li><a href="200-hour-yoga-teacher-training.html">' + ic('book') + '200 Hour Teacher Training</a></li><li><a href="300-hour-yoga-teacher-training.html">' + ic('layers') + '300 Hour Teacher Training</a></li><li><a href="500-hour-yoga-teacher-training.html">' + ic('award') + '500 Hour Teacher Training</a></li><li><a href="sound-healing-course.html">' + ic('music') + 'Sound Healing Course</a></li><li><a href="aerial-yoga-teacher-training.html">' + ic('wind') + 'Aerial Yoga Training</a></li></ul></div>' +
    '<div class="col-lg-4"><h3>Get in Touch</h3><ul class="f-links f-contact">' +
      '<li><span class="f-ico">' + ic('phone', 16) + '</span><a href="tel:+' + SITE.phoneLink + '">' + SITE.phone + '</a></li>' +
      '<li><span class="f-ico">' + ic('mail', 16) + '</span><a href="mailto:' + SITE.email + '">' + SITE.email + '</a></li>' +
      '<li><span class="f-ico">' + ic('pin', 16) + '</span><span>' + SITE.address + '<br><a class="f-more" href="contact.html#map">View on map</a></span></li>' +
      '<li><span class="f-ico">' + ic('clock', 16) + '</span><span>Mon to Sat: 8 AM to 8 PM<br>Sunday: 10 AM to 6 PM (IST)</span></li></ul></div>' +
  '</div></div>' +

  /* Footer part 4: bottom bar */
  '<div class="f-bottom"><div class="container d-flex justify-content-between align-items-center flex-wrap gap-2">' +
    '<span>© 2026 Satyam Yoga School, Rishikesh. All rights reserved.</span>' +
    '<span class="f-bottom-links"><a href="faq.html">' + ic('help') + 'FAQ</a><a href="payment.html">' + ic('card') + 'Payment</a><a href="payment-policy.html">' + ic('shield') + 'Payment Policy</a><a href="contact.html">' + ic('chat') + 'Contact</a><button type="button" id="toTop" aria-label="Back to top">Back to top ↑</button></span>' +
  '</div></div></footer>';

var EXTRAS_HTML =
'<a class="wa-btn" href="https://wa.me/' + SITE.phoneLink + '?text=Hello%20Satyam%20Yoga%20School" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M16 3C9 3 3.400 8.600 3.400 15.500c0 2.400.7 4.700 1.900 6.600L3.200 29l7.100-2.100a12.600 12.600 0 0 0 5.700 1.400c7 0 12.600-5.600 12.600-12.500S23 3 16 3zm0 22.800c-1.900 0-3.700-.5-5.300-1.500l-.4-.2-4.200 1.200 1.300-4-.3-.4a10.200 10.200 0 0 1-1.600-5.400C5.500 9.900 10.200 5.300 16 5.300s10.500 4.600 10.500 10.300S21.800 25.800 16 25.800zm5.700-7.600c-.3-.2-1.900-.9-2.200-1s-.5-.2-.7.200-.8 1-1 1.200-.4.200-.7 0a8.600 8.600 0 0 1-4.300-3.700c-.3-.6.300-.5.900-1.700.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400s-1.200 1.200-1.200 2.800 1.200 3.300 1.400 3.500 2.400 3.600 5.800 5c2.200.9 3 .9 4 .8.600-.1 1.900-.8 2.200-1.600s.3-1.400.2-1.600-.3-.3-.6-.4z"/></svg></a>' +
'<button class="enquiry-float" data-bs-toggle="modal" data-bs-target="#enquiryModal">Enquiry Now</button>' +
'<div class="modal fade" id="enquiryModal" tabindex="-1" aria-labelledby="enquiryTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg"><div class="modal-content enroll-modal-content">' +
  '<div class="modal-header enroll-modal-header"><p class="modal-title h3" id="enquiryTitle">Satyam Yoga School \u2013 Enrollment Form</p><button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button></div>' +
  '<div class="modal-body enroll-modal-body"><form id="enquiryForm" novalidate>' +
    '<div class="row g-3">' +
      '<div class="col-md-6"><label for="eName" class="form-label"><span class="f-field-ico" aria-hidden="true">👤</span>Full Name<span class="req" aria-hidden="true">*</span></label><input type="text" class="form-control" id="eName" placeholder="Your Name" required></div>' +
      '<div class="col-md-6"><label for="eEmail" class="form-label"><span class="f-field-ico" aria-hidden="true">✉</span>Email<span class="req" aria-hidden="true">*</span></label><input type="email" class="form-control" id="eEmail" placeholder="Email Address" required></div>' +
      '<div class="col-md-6"><label for="eCourse" class="form-label"><span class="f-field-ico" aria-hidden="true">📚</span>Select Course<span class="req" aria-hidden="true">*</span></label><select class="form-select" id="eCourse" required><option value="" selected disabled>Select Course</option><option>100 Hour Teacher Training</option><option>200 Hour Teacher Training</option><option>300 Hour Teacher Training</option><option>500 Hour Teacher Training</option><option>Sound Healing Course</option><option>Aerial Yoga Teacher Training</option><option>5, 7 and 10 Day Retreat</option></select></div>' +
      '<div class="col-md-6"><label for="eCountry" class="form-label"><span class="f-field-ico" aria-hidden="true">🌏</span>Country<span class="req" aria-hidden="true">*</span></label><select class="form-select" id="eCountry" required><option value="" selected disabled>Select Country</option></select></div>' +
      '<div class="col-md-6"><label for="ePhone" class="form-label"><span class="f-field-ico" aria-hidden="true">☎</span>Mobile Number<span class="req" aria-hidden="true">*</span></label><input type="tel" class="form-control" id="ePhone" placeholder="Mobile Number" required></div>' +
      '<div class="col-md-6"><label for="eWhatsapp" class="form-label"><span class="f-field-ico" aria-hidden="true">💬</span>WhatsApp Number<span class="req" aria-hidden="true">*</span></label><input type="tel" class="form-control" id="eWhatsapp" placeholder="WhatsApp Number" required></div>' +
      '<div class="col-12"><label for="eMsg" class="form-label"><span class="f-field-ico" aria-hidden="true">✎</span>Remark Message<span class="req" aria-hidden="true">*</span></label><textarea class="form-control" id="eMsg" rows="3" placeholder="Your Message" required></textarea></div>' +
      '<div class="col-12"><label for="eSource" class="form-label"><span class="f-field-ico" aria-hidden="true">📣</span>Where did you hear about us?<span class="req" aria-hidden="true">*</span></label><select class="form-select" id="eSource" required><option value="Google Search" selected>Google Search</option><option>Instagram</option><option>YouTube</option><option>Facebook</option><option>Friend / Alumni Referral</option><option>Other</option></select></div>' +
    '</div>' +
    '<p class="req-note"><span class="req" aria-hidden="true">*</span> All fields are required.</p>' +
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
  /* Populate all countries into popup & contact country dropdowns */
  populateCountrySelect(document.getElementById("eCountry"), "Select Country");
  populateCountrySelect(document.getElementById("cCountry"), "Select Country *");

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

  /* Contact page: validate all mandatory fields, then send by WhatsApp or by email */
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
      [f.name, f.email, f.course, f.country, f.phone, f.whatsapp, f.msg, f.source, f.consent].forEach(function (el) {
        if (el) el.classList.remove("is-invalid");
      });

      if (!f.name || f.name.value.trim().length < 2) { if (f.name) f.name.classList.add("is-invalid"); ok = false; }
      if (!f.email || !/^\S+@\S+\.\S+$/.test(f.email.value.trim())) { if (f.email) f.email.classList.add("is-invalid"); ok = false; }
      if (!f.course || !f.course.value) { if (f.course) f.course.classList.add("is-invalid"); ok = false; }
      if (!f.country || !f.country.value) { if (f.country) f.country.classList.add("is-invalid"); ok = false; }
      if (!f.phone || !/^[0-9+\-\s]{8,15}$/.test(f.phone.value.trim())) { if (f.phone) f.phone.classList.add("is-invalid"); ok = false; }
      if (!f.whatsapp || !/^[0-9+\-\s]{8,15}$/.test(f.whatsapp.value.trim())) { if (f.whatsapp) f.whatsapp.classList.add("is-invalid"); ok = false; }
      if (!f.msg || f.msg.value.trim().length < 5) { if (f.msg) f.msg.classList.add("is-invalid"); ok = false; }
      if (!f.source || !f.source.value) { if (f.source) f.source.classList.add("is-invalid"); ok = false; }
      if (!f.consent || !f.consent.checked) { if (f.consent) f.consent.classList.add("is-invalid"); ok = false; }

      if (!ok) {
        if (cNote) cNote.textContent = "Please fill in all mandatory fields and check the consent box.";
        return null;
      }

      return "Hello Satyam Yoga School,\n" +
        "Name: " + f.name.value.trim() + "\n" +
        "Email: " + f.email.value.trim() + "\n" +
        "Course: " + f.course.value + "\n" +
        "Country: " + f.country.value + "\n" +
        "Mobile: " + f.phone.value.trim() + "\n" +
        "WhatsApp: " + f.whatsapp.value.trim() + "\n" +
        "Heard via: " + f.source.value + "\n" +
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

  /* Reviews & Testimonials: redirect to each card's real YouTube video link */
  document.querySelectorAll(".yt-card[data-yt-url]").forEach(function (card) {
    card.addEventListener("click", function () {
      var url = card.getAttribute("data-yt-url");
      if (url && url.trim() !== "" && url.indexOf("VIDEO_ID_") === -1) {
        window.open(url.trim(), "_blank", "noopener,noreferrer");
      }
    });
  });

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

      /* every field is required */
      var phoneOk = /^[0-9+\-\s]{8,15}$/;
      var fields = [
        { el: n,      label: "Full Name",        ok: n.value.trim().length >= 2 },
        { el: em,     label: "Email",            ok: /^\S+@\S+\.\S+$/.test(em.value.trim()) },
        { el: co,     label: "Course",           ok: !!co.value },
        { el: ct,     label: "Country",          ok: !!(ct && ct.value) },
        { el: ph,     label: "Mobile Number",    ok: phoneOk.test(ph.value.trim()) },
        { el: wa,     label: "WhatsApp Number",  ok: !!wa && phoneOk.test(wa.value.trim()) },
        { el: msgBox, label: "Remark Message",   ok: !!msgBox && msgBox.value.trim().length >= 3 },
        { el: src,    label: "Where you heard about us", ok: !!(src && src.value) }
      ];
      var missing = [], firstBad = null;
      fields.forEach(function (f) {
        if (!f.el) return;
        f.el.classList.remove("is-invalid");
        if (!f.ok) {
          f.el.classList.add("is-invalid");
          missing.push(f.label);
          if (!firstBad) firstBad = f.el;
        }
      });
      if (missing.length) {
        note.textContent = "Please complete: " + missing.join(", ") + ".";
        if (firstBad && firstBad.focus) firstBad.focus();
        return;
      }

      var msg = "Hello Satyam Yoga School,\n" +
        "Name: " + n.value.trim() + "\n" +
        "Email: " + em.value.trim() + "\n" +
        "Course: " + co.value + "\n" +
        "Country: " + (ct && ct.value.trim() ? ct.value.trim() : "-") + "\n" +
        "Mobile: " + ph.value.trim() + "\n" +
        "WhatsApp: " + wa.value.trim() + "\n" +
        "Heard via: " + (src ? src.value : "-") + "\n" +
        "Remark: " + msgBox.value.trim();

      window.open("https://wa.me/" + SITE.phoneLink + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      note.textContent = "Thank you! Opening WhatsApp with your enrollment details.";
      form.reset();
    });

    /* remove the red mark as soon as the field is corrected */
    function clearMark(ev) { if (ev.target && ev.target.classList) ev.target.classList.remove("is-invalid"); }
    form.addEventListener("input", clearMark);
    form.addEventListener("change", clearMark);

    /* start clean every time the popup is closed */
    var enqModal = document.getElementById("enquiryModal");
    if (enqModal) {
      enqModal.addEventListener("hidden.bs.modal", function () {
        form.querySelectorAll(".is-invalid").forEach(function (el) { el.classList.remove("is-invalid"); });
        var fn = document.getElementById("formNote");
        if (fn) fn.textContent = "";
      });
    }
  }
});

/* Read more / Read less toggle across review cards */
document.addEventListener("click", function (e) {
  var btn = e.target.closest(".g-read-more-btn, .ay-read-more-btn, .ab-read-more-btn, .rt-read-more-btn, .sh-read-more-btn");
  if (!btn) return;
  var card = btn.closest(".g-card-v2, .ay-g-card, .ab-g-card, .rt-g-card, .sh-g-card");
  if (!card) return;
  var expanded = card.classList.toggle("is-expanded");
  btn.setAttribute("aria-expanded", expanded ? "true" : "false");
  btn.textContent = expanded ? "Read less" : "Read more";
});

/* Home page slider & reveal helpers */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    /* 1. Teachers 4-at-a-time slider (6 teachers, step by 1: 1-4 -> 2-5 -> 3-6) */
    var teacherTrack = document.getElementById("teacherTrack");
    var teacherPrevBtn = document.getElementById("teacherPrevBtn");
    var teacherNextBtn = document.getElementById("teacherNextBtn");

    if (teacherTrack && teacherPrevBtn && teacherNextBtn) {
      var teacherSlides = Array.from(teacherTrack.children);
      var teacherIndex = 0;

      function getVisibleTeachers() {
        if (window.innerWidth <= 575) return 1;
        if (window.innerWidth <= 991) return 2;
        return 4;
      }

      function renderTeacherSlider() {
        var visible = getVisibleTeachers();
        var maxIdx = Math.max(0, teacherSlides.length - visible);
        if (teacherIndex > maxIdx) teacherIndex = maxIdx;
        if (teacherIndex < 0) teacherIndex = 0;
        var slideW = teacherSlides[0] ? teacherSlides[0].getBoundingClientRect().width : 0;
        teacherTrack.style.transform = "translateX(-" + (teacherIndex * slideW) + "px)";
      }

      teacherNextBtn.addEventListener("click", function () {
        var maxIdx = Math.max(0, teacherSlides.length - getVisibleTeachers());
        teacherIndex = teacherIndex >= maxIdx ? 0 : teacherIndex + 1;
        renderTeacherSlider();
      });

      teacherPrevBtn.addEventListener("click", function () {
        var maxIdx = Math.max(0, teacherSlides.length - getVisibleTeachers());
        teacherIndex = teacherIndex <= 0 ? maxIdx : teacherIndex - 1;
        renderTeacherSlider();
      });

      window.addEventListener("resize", renderTeacherSlider);
      renderTeacherSlider();
    }

    /* 2. Image Gallery Marquee (10 images, auto + Prev/Next controls, no zoom) */
    var gViewport = document.getElementById("galleryMarqueeViewport");
    var gTrack = document.getElementById("galleryMarqueeTrack");
    var gPrev = document.getElementById("galleryPrevBtn");
    var gNext = document.getElementById("galleryNextBtn");

    if (gViewport && gTrack) {
      var origCards = Array.from(gTrack.children);
      origCards.forEach(function (card) {
        var clone = card.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        gTrack.appendChild(clone);
      });

      var gOffset = 0;
      var gPaused = false;
      var gLastTs = null;

      function getGallerySetWidth() {
        var w = 0;
        for (var i = 0; i < origCards.length; i++) {
          w += origCards[i].getBoundingClientRect().width + 16;
        }
        return w || 1;
      }

      function moveGallery(delta) {
        var setW = getGallerySetWidth();
        gOffset += delta;
        while (gOffset >= setW) gOffset -= setW;
        while (gOffset < 0) gOffset += setW;
        gTrack.style.transform = "translateX(-" + gOffset + "px)";
      }

      if (gNext) gNext.addEventListener("click", function () { moveGallery(266); });
      if (gPrev) gPrev.addEventListener("click", function () { moveGallery(-266); });

      gViewport.addEventListener("mouseenter", function () { gPaused = true; });
      gViewport.addEventListener("mouseleave", function () { gPaused = false; gLastTs = null; });

      function tickGallery(ts) {
        if (gLastTs === null) gLastTs = ts;
        var dt = (ts - gLastTs) / 1000;
        gLastTs = ts;
        if (!gPaused) moveGallery(40 * dt);
        requestAnimationFrame(tickGallery);
      }

      requestAnimationFrame(tickGallery);
    }

    var homeCards = document.querySelectorAll(
      ".course-card, .teacher-slide-card, .yt-card, .g-card-v2, .social-presence-card"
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