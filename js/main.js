(function () {
  "use strict";
  var d = document;

  // Mobile nav
  var toggle = d.querySelector(".nav-toggle"), nav = d.getElementById("nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    };
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setOpen(false); toggle.focus(); }
    });
  }

  // Reveal on scroll
  var items = d.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Gallery arrows (strips stay scrollable and keyboard-focusable without them)
  d.querySelectorAll("[data-gallery]").forEach(function (g) {
    var strip = g.querySelector(".strip");
    if (!strip) return;
    var prev = d.createElement("button"), next = d.createElement("button");
    prev.type = next.type = "button";
    prev.className = "gal-btn prev"; next.className = "gal-btn next";
    prev.setAttribute("aria-label", "Previous screenshot"); next.setAttribute("aria-label", "Next screenshot");
    prev.textContent = "\u2039"; next.textContent = "\u203A";
    g.appendChild(prev); g.appendChild(next);
    var step = function (dir) {
      var f = strip.querySelector("figure");
      var w = f ? f.getBoundingClientRect().width + 16 : strip.clientWidth * 0.8;
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      strip.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" });
    };
    var update = function () {
      prev.disabled = strip.scrollLeft < 4;
      next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
    };
    prev.addEventListener("click", function () { step(-1); });
    next.addEventListener("click", function () { step(1); });
    strip.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    strip.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });
    update();
  });

  // Copy email
  var cp = d.querySelector("[data-copy]"), st = d.querySelector(".copy-status");
  if (cp && st) {
    cp.addEventListener("click", function () {
      var txt = cp.getAttribute("data-copy");
      var done = function (ok) {
        st.textContent = ok ? "Copied! See you in the inbox." : "Couldn\u2019t copy. Select the address above instead.";
        setTimeout(function () { st.textContent = ""; }, 3500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { done(false); });
      } else { done(false); }
    });
  }

  var y = d.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();

// Back to top: the sticky header made #top a no-op, so scroll explicitly.
document.querySelectorAll('a[href="#top"]').forEach(function (a) {
  a.addEventListener("click", function (e) {
    e.preventDefault();
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (history.replaceState) history.replaceState(null, "", location.pathname);
  });
});
