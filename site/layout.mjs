// Shared shell — defined once. Head, header, drawer, footer, motion toggle.
import { NAV, CONTACT } from "./data.mjs";

const mark = `<svg class="brand-mark" width="20" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true">
  <path d="M10 22V8" stroke="var(--green)" stroke-width="1.6"/>
  <path d="M10 12C10 12 4 11 2 6C7 6 10 9 10 9" fill="var(--green)"/>
  <path d="M10 9C10 9 10 3 16 1C16 6 12 8 10 8" fill="var(--green)"/>
  <path d="M10 13C10 13 14 12 18 9C15 14 10 14 10 14" fill="var(--green)" opacity="0.8"/>
</svg>`;

function headerHTML(current) {
  const links = NAV.map(
    (n) => `<a href="${n.href}"${current === n.key ? ' aria-current="page"' : ""}>${n.label}</a>`
  ).join("\n        ");
  return `<header class="site-header">
    <div class="header-inner">
      <a class="brand" href="/index.html" aria-label="Greenturf — home">${mark}<span>Greenturf</span></a>
      <nav class="nav-primary" aria-label="Primary">
        ${links}
      </nav>
      <div class="header-cta">
        <a class="btn" href="/contact.html">Start a Project <span class="arr">&rarr;</span></a>
      </div>
      <button class="nav-toggle" aria-label="Menu" aria-expanded="false" aria-controls="drawer">
        <span class="bars"></span>
      </button>
    </div>
  </header>
  <div class="drawer" id="drawer">
    <nav aria-label="Mobile">
      ${NAV.map((n, i) => `<a class="drawer-link" href="${n.href}"><span>${n.label}</span><span class="index-num">0${i + 1}</span></a>`).join("\n      ")}
      <a class="drawer-link" href="/contact.html"><span>Start a Project</span><span class="index-num">0${NAV.length + 1}</span></a>
    </nav>
    <div class="drawer-foot">
      <a href="tel:${CONTACT.phoneHref}">${CONTACT.phone}</a>
      <a href="mailto:${CONTACT.email}">${CONTACT.email}</a>
      <span>${CONTACT.region}</span>
    </div>
  </div>`;
}

function footerHTML() {
  return `<footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="mega">Create<br><span style="color:var(--green)">Cultivate</span></div>
          <p class="footer-ethos">One firm carries a property through its whole life — designed, built, and kept. Since 1996.</p>
        </div>
        <div class="footer-col">
          <h4>Build</h4>
          <a href="/design-build.html">Design &amp; Build</a>
          <a href="/work.html">Work</a>
          <a href="/process.html">Process</a>
          <a href="/design-build.html#elements">Elements</a>
        </div>
        <div class="footer-col">
          <h4>Maintain</h4>
          <a href="/maintenance.html">Maintenance</a>
          <a href="/maintenance-residential.html">Residential Programs</a>
          <a href="/maintenance-commercial.html">Commercial Programs</a>
          <a href="/maintenance-standards.html">Service Standards</a>
        </div>
        <div class="footer-col">
          <h4>Studio</h4>
          <a href="/about.html">Story</a>
          <a href="/about-philosophy.html">Philosophy</a>
          <a href="/about-values.html">Values</a>
          <a href="/contact.html">Contact</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span data-year>2026</span> Greenturf Inc. &middot; ${CONTACT.region}</span>
        <span><a href="tel:${CONTACT.phoneHref}">${CONTACT.phone}</a> &middot; <a href="mailto:${CONTACT.email}">${CONTACT.email}</a></span>
        <span class="label--faint" style="letter-spacing:.18em;font-size:.66rem">Create &nbsp;|&nbsp; Cultivate</span>
      </div>
    </div>
  </footer>`;
}

export function page({ title, description, current = "", body, bodyClass = "" }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} — Greenturf</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#0C0F0D">
  <meta property="og:title" content="${title} — Greenturf">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Anton&family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/site.css">
</head>
<body class="${bodyClass}">
  ${headerHTML(current)}
  <main id="main">
${body}
  </main>
  ${footerHTML()}
  <button class="motion-toggle" aria-pressed="true" aria-label="Toggle motion">
    <span class="dot"></span><span class="mt-label">Motion on</span>
  </button>
  <script src="/assets/js/site.js"></script>
</body>
</html>`;
}
