/* =========================================================================
   GREENTURF — behavior
   Spectacle with an off-switch (brief §6). Motion is orchestrated, optional,
   and honors prefers-reduced-motion as a first-class path.
   ========================================================================= */
(() => {
  "use strict";
  const root = document.documentElement;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---- motion preference: explicit toggle, persisted, defaults to OS pref ---- */
  const STORE = "gt-motion";
  function motionEnabled() {
    // deep-link override (accessibility / sharing a calm view): ?motion=off|on
    const q = new URLSearchParams(location.search).get("motion");
    if (q === "off") return false;
    if (q === "on") return true;
    const saved = localStorage.getItem(STORE);
    if (saved === "on") return true;
    if (saved === "off") return false;
    return !prefersReduced.matches;           // default follows the system
  }
  function applyMotion(on) {
    root.classList.toggle("no-motion", !on);
    root.classList.toggle("snap", on);        // proximity snap only when motion is on
    const t = document.querySelector(".motion-toggle");
    if (t) {
      t.setAttribute("aria-pressed", String(on));
      t.querySelector(".mt-label").textContent = on ? "Motion on" : "Motion off";
    }
  }
  let motion = motionEnabled();
  applyMotion(motion);

  /* ---- image fade-up from a hand-assigned dominant color ---- */
  function hydrateImages() {
    document.querySelectorAll(".media img").forEach((img) => {
      const done = () => img.classList.add("is-loaded");
      if (img.complete && img.naturalWidth) { done(); }
      else { img.addEventListener("load", done, { once: true }); img.addEventListener("error", done, { once: true }); }
    });
  }

  /* ---- orchestrated reveal: one staggered entrance per section ---- */
  function initReveal() {
    const targets = document.querySelectorAll("[data-reveal], [data-reveal-group]");
    if (!motion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    targets.forEach((el) => io.observe(el));
  }

  /* ---- header: condense on scroll, hide on scroll-down / show on scroll-up ---- */
  function initHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    let last = window.scrollY, ticking = false;
    function update() {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 24);
      if (!document.body.classList.contains("menu-open")) {
        if (y > 240 && y > last + 4) header.classList.add("is-hidden");
        else if (y < last - 4) header.classList.remove("is-hidden");
      }
      last = y; ticking = false;
    }
    window.addEventListener("scroll", () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
  }

  /* ---- mobile drawer ---- */
  function initDrawer() {
    const toggle = document.querySelector(".nav-toggle");
    const drawer = document.querySelector(".drawer");
    if (!toggle || !drawer) return;
    function close() { document.body.classList.remove("menu-open"); toggle.setAttribute("aria-expanded", "false"); }
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(open));
      document.querySelector(".site-header").classList.remove("is-hidden");
    });
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---- motion toggle button ---- */
  function initToggle() {
    const t = document.querySelector(".motion-toggle");
    if (!t) return;
    t.addEventListener("click", () => {
      motion = !motion;
      localStorage.setItem(STORE, motion ? "on" : "off");
      applyMotion(motion);
      if (motion) initReveal();
      else document.querySelectorAll("[data-reveal],[data-reveal-group]").forEach((el) => el.classList.add("is-in"));
    });
  }

  /* ---- work index filtering (residential / commercial) ---- */
  function initFilters() {
    const bar = document.querySelector("[data-filters]");
    if (!bar) return;
    const items = Array.from(document.querySelectorAll(".work-item"));
    bar.querySelectorAll(".filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.dataset.filter;
        bar.querySelectorAll(".filter").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        items.forEach((it) => {
          const show = f === "all" || it.dataset.cat === f;
          it.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  /* ---- year in footer ---- */
  function initYear() {
    const y = document.querySelector("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateImages();
    initReveal();
    initHeader();
    initDrawer();
    initToggle();
    initFilters();
    initYear();
  });
})();
