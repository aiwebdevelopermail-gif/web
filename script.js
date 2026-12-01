/* AI Web Developer — minimal progressive enhancement */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header hairline on scroll ---------- */
  var header = document.getElementById("siteHeader");

  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");

  function closeNav() {
    mainNav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  navToggle.addEventListener("click", function () {
    var open = mainNav.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  /* ---------- FAQ accordion ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));

  function closeItem(item) {
    item.classList.remove("open");
    item.querySelector(".faq-a").style.maxHeight = null;
    item.querySelector(".faq-q").setAttribute("aria-expanded", "false");
  }

  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");

    btn.addEventListener("click", function () {
      var willOpen = !item.classList.contains("open");
      faqItems.forEach(closeItem);

      if (willOpen) {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* Keep an open panel correctly sized if the viewport changes */
  window.addEventListener("resize", function () {
    faqItems.forEach(function (item) {
      if (!item.classList.contains("open")) return;
      var panel = item.querySelector(".faq-a");
      panel.style.maxHeight = "none";
      var h = panel.scrollHeight;
      panel.style.maxHeight = h + "px";
    });
  });

  /* ---------- Reveal on scroll (once, subtle) ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();


/* ============ Enquiry form (mailto, no backend) ============ */
(function () {
  var form = document.getElementById("quoteForm");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var v = function (n) { var el = form.elements[n]; return el ? String(el.value || "").trim() : ""; };
    var business = v("business");
    var body = [
      "Name: " + v("name"),
      "Business: " + business,
      "Package: " + v("package"),
      "",
      v("message")
    ].join("\n");
    var url = "mailto:aiwebdevelopermail@gmail.com?subject=" + encodeURIComponent("Website enquiry — " + business) + "&body=" + encodeURIComponent(body);
    window.location.href = url;
  });
})();
