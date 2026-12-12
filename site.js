/* TRISÈVE — site behaviours */
(function () {
  "use strict";

  var BRAND_EMAIL = "moceo@triseve.com";

  /* ----- mobile nav ----- */
  var navbtn = document.querySelector(".navbtn");
  var nav = document.getElementById("nav");
  if (navbtn && nav) {
    navbtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navbtn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        navbtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ----- reveal on scroll ----- */
  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add("in"); });
  }

  /* ----- email links ----- */
  document.querySelectorAll("[data-email]").forEach(function (a) {
    a.href = "mailto:" + BRAND_EMAIL;
    if (!a.textContent.trim()) a.textContent = BRAND_EMAIL;
  });

  /* ----- capture forms → mail compose (no backend yet) ----- */
  var SUBJECTS = {
    "newsletter": "Join the list — Trisève",
    "reserve-333": "Reserve — La Crème Essentielle N° 333",
    "waitlist-calme": "Waitlist — La Crème Calme"
  };
  document.querySelectorAll("form[data-capture]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input[type=email]");
      var msg = form.parentElement.querySelector(".capture__msg");
      var email = (input.value || "").trim();
      if (!email || email.indexOf("@") < 1) {
        if (msg) msg.textContent = "Please enter a valid email address.";
        input.focus();
        return;
      }
      var list = form.getAttribute("data-list") || "newsletter";
      var subject = SUBJECTS[list] || SUBJECTS.newsletter;
      var body = "Please add me to the list.\n\nEmail: " + email + "\nList: " + list;
      window.location.href = "mailto:" + BRAND_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      if (msg) msg.textContent = "Your mail app is opening — press send and you're on the list.";
    });
  });

  /* ----- PDP gallery: thumbnails swap the large view (photo or muted loop) ----- */
  var gmain = document.getElementById("g-main");
  if (gmain) {
    var thumbs = document.querySelectorAll(".gallery__thumbs button");
    thumbs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.getAttribute("aria-current")) return;
        thumbs.forEach(function (b) { b.removeAttribute("aria-current"); });
        btn.setAttribute("aria-current", "true");
        var type = btn.getAttribute("data-type");
        var label = (btn.getAttribute("aria-label") || "").replace(/^Video: /, "");
        var node;
        if (type === "video") {
          node = document.createElement("video");
          node.muted = true; node.loop = true; node.playsInline = true;
          node.setAttribute("muted", ""); node.setAttribute("playsinline", "");
          node.poster = btn.getAttribute("data-poster") || "";
          node.setAttribute("aria-label", label);
          var s = document.createElement("source");
          s.src = btn.getAttribute("data-src"); s.type = "video/mp4";
          node.appendChild(s);
          node.addEventListener("click", function () { if (node.paused) node.play().catch(function () {}); else node.pause(); });
        } else {
          node = document.createElement("img");
          node.className = "g-photo";
          var set = btn.getAttribute("data-srcset");
          if (set) { node.srcset = set; node.sizes = "(max-width:960px) 100vw, 56vw"; }
          node.src = btn.getAttribute("data-src");
          node.alt = label;
          var pos = btn.getAttribute("data-pos");
          if (pos) node.style.objectPosition = pos;
        }
        gmain.textContent = "";
        gmain.appendChild(node);
        if (type === "video" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) node.play().catch(function () {});
      });
    });
  }

  /* ----- homepage mini lotion checker: hand the pasted list to /lotion-checker (kept in the URL hash, never sent) ----- */
  document.querySelectorAll("form[data-lc-go]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var t = (f.querySelector("textarea").value || "").trim();
      window.location.href = "/lotion-checker" + (t ? "#l=" + encodeURIComponent(t) : "");
    });
  });

  /* ----- lazy-play below-fold videos; respect reduced motion ----- */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var vids = document.querySelectorAll("video");
  if (reduced) {
    vids.forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); });
  } else if ("IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { v.play().catch(function () {}); } else { v.pause(); }
      });
    }, { rootMargin: "160px 0px" });
    vids.forEach(function (v) { vio.observe(v); });
  }

  /* click any video to pause/resume */
  vids.forEach(function (v) {
    v.addEventListener("click", function () {
      if (v.paused) v.play().catch(function () {}); else v.pause();
    });
  });

  /* ----- quantity steppers ----- */
  document.querySelectorAll(".qty").forEach(function (q) {
    var input = q.querySelector("input");
    q.addEventListener("click", function (e) {
      var b = e.target.closest("[data-qty]");
      if (!b || !input) return;
      var v = (parseInt(input.value, 10) || 1) + parseInt(b.getAttribute("data-qty"), 10);
      input.value = Math.min(10, Math.max(1, v));
    });
  });

  /* ----- add to bag -----
     window.TRISEVE.addToCart(items) is provided by cart.js once Shopify is connected.
     Until then, buttons show a clear message instead of doing nothing. */
  window.TRISEVE = window.TRISEVE || {};
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-add],[data-add-both]");
    if (!btn) return;
    var scope = btn.closest(".buy__act, .bundle__cta, .sticky-buy") || document;
    var msg = scope.querySelector("[data-add-msg]") || document.querySelector("[data-add-msg]");
    var qtyInput = document.querySelector("[data-qty-input]");
    var qty = qtyInput ? Math.min(10, Math.max(1, parseInt(qtyInput.value, 10) || 1)) : 1;
    var items = btn.hasAttribute("data-add-both")
      ? [{ slug: "creme-essentielle-333", qty: 1 }, { slug: "la-creme-calme", qty: 1 }]
      : [{ slug: btn.getAttribute("data-add"), qty: qty }];
    if (typeof window.TRISEVE.addToCart === "function") {
      window.TRISEVE.addToCart(items, msg);
    } else if (msg) {
      msg.textContent = "Checkout is being connected. Join the list below and we’ll email you the moment it opens.";
    }
  });

  /* ----- sticky mobile buy bar ----- */
  var sticky = document.querySelector("[data-sticky]");
  var buy = document.getElementById("buy");
  if (sticky && buy && "IntersectionObserver" in window) {
    sticky.hidden = false;
    new IntersectionObserver(function (entries) {
      var out = !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0;
      sticky.classList.toggle("show", out);
    }).observe(buy);
  }

  /* ----- year ----- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();

/* Ingredients: filter by cream, and open the card or swap row named in the URL hash */
(function () {
  var btns = document.querySelectorAll(".ifilter [data-filter]");
  btns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      btns.forEach(function (x) { x.classList.toggle("is-on", x === btn); x.setAttribute("aria-pressed", x === btn ? "true" : "false"); });
      document.querySelectorAll(".igroup").forEach(function (g) {
        var any = false;
        g.querySelectorAll(".ic").forEach(function (c) {
          var show = f === "all" || (c.getAttribute("data-in") || "").split(" ").indexOf(f) > -1;
          c.hidden = !show; if (show) any = true;
        });
        g.hidden = !any;
      });
    });
  });
  function openHash() {
    if (!location.hash) return;
    var el;
    try { el = document.querySelector(location.hash); } catch (e) { return; }
    if (el && el.tagName === "DETAILS") { el.open = true; el.scrollIntoView({ block: "center" }); }
  }
  window.addEventListener("hashchange", openHash);
  openHash();
})();
