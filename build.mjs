// =========================================================================
// GREENTURF static build — no dependencies. `node build.mjs` -> /dist
// =========================================================================
import { mkdir, writeFile, copyFile, rm, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { page } from "./site/layout.mjs";
import {
  IMG, PROCESS, ELEMENTS, PROJECTS, PROJECT_PLACEHOLDERS,
  MAINT_RES, MAINT_COM, STANDARDS, VALUES, TEAM, CONTACT,
} from "./site/data.mjs";

const __dir = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dir, "dist");

/* ------------------------------ render helpers ------------------------------ */
function media(key, { cls = "media--43", eager = false, cap = "" } = {}) {
  const im = IMG[key];
  if (!im) return placeholder("Missing image", cls);
  const load = eager ? `loading="eager" fetchpriority="high"` : `loading="lazy"`;
  const capHTML = cap ? `<figcaption class="media-cap">${cap}</figcaption>` : "";
  return `<figure class="media ${cls}" style="--ph:${im.ph}">
        <img src="/assets/img/${im.file}" alt="${im.alt}" ${load} decoding="async">
      </figure>${capHTML}`;
}
function placeholder(label, cls = "media--43") {
  return `<div class="media placeholder ${cls}" role="img" aria-label="${label}">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 21V9M12 9C12 9 7 8 5 4C10 4 12 8 12 8M12 8C12 8 13 3 19 2C18 7 14 8 12 8"/></svg>
        <span class="label">${label}</span>
        <span style="font-size:.7rem">Placeholder — replace with real project photo</span>
      </div>`;
}
const u = (s) => s; // passthrough for readability

/* ============================== HOME ============================== */
function home() {
  const featured = PROJECTS.filter((p) => p.feature).concat(PROJECTS.filter((p) => !p.feature)).slice(0, 3);
  const body = `
  <section class="hero snap-beat">
    ${media("treelights", { cls: "", eager: true })}
    <div class="hero__scrim"></div>
    <div class="hero__inner wrap">
      <div data-reveal-group>
        <p class="label label--green hero__eyebrow">Design &middot; Build &middot; Cultivate &nbsp;/&nbsp; Since 1996</p>
        <h1 class="mega">A property,<br>carried for<br>its whole life.</h1>
        <p class="hero__sub">Greenturf is a turn-key design-build studio in the Oklahoma City metro. One firm draws the landscape, builds it, and keeps it for the years after.</p>
        <div class="hero__cta">
          <a class="btn" href="/work.html">See the Work <span class="arr">&rarr;</span></a>
          <a class="btn btn--ghost" href="/maintenance.html">Maintenance <span class="arr">&rarr;</span></a>
        </div>
      </div>
    </div>
    <a class="scrollcue" href="#lede" aria-label="Scroll"><span class="line"></span><span class="label">Scroll</span></a>
  </section>

  <section class="section snap-beat" id="lede">
    <div class="wrap statement statement--measure" data-reveal>
      <p>One firm. <span class="accent">Design, build,</span> and the years after.</p>
    </div>
  </section>

  <section class="band band--screen snap-beat">
    ${media("watergarden", { cls: "" })}
    <div class="band__scrim"></div>
    <div class="band__content wrap" style="align-items:flex-end;padding-bottom:clamp(3rem,8vh,6rem)">
      <div data-reveal style="max-width:34ch">
        <p class="label label--green">The turn-key promise</p>
        <p class="h2" style="margin-top:1rem">We don't hand the property off. We hold it.</p>
      </div>
    </div>
  </section>

  <section class="section snap-beat">
    <div class="wrap beat-grid beat-grid--narrow" data-reveal-group>
      <div class="beat-copy">
        <p class="label">The difference</p>
        <h2 class="h2">Most firms only design. Or only build. Or only mow.</h2>
        <div class="body-text"><p>Greenturf does all three, in order, as one company. The crew that builds a wall answers to the same studio that drew it. The crew that maintains the property is the firm that made it. Nothing is lost in a handoff, because there is no handoff.</p></div>
        <a class="link" href="/process.html">See how the work moves <span class="arr">&rarr;</span></a>
      </div>
      <div>${media("raisedbed", { cls: "media--tall", cap: `<span class="index-num">Raised Stone Garden</span><span>Stacked stone &middot; brick &middot; layered planting</span>` })}</div>
    </div>
  </section>

  <section class="snap-beat" aria-label="Choose a path">
    <div class="fork" data-reveal-group>
      <a class="fork__card" href="/design-build.html">
        ${media("firedusk", { cls: "" })}
        <div class="fork__veil"></div>
        <p class="label label--green">Design &amp; Build</p>
        <h2 class="h2">Make something<br>that wasn't there.</h2>
        <p class="body-text">Outdoor kitchens, fire, patios, water, light and full landscape design — drawn and built to one vision.</p>
        <span class="link">Explore Design &amp; Build <span class="arr">&rarr;</span></span>
      </a>
      <a class="fork__card" href="/maintenance.html">
        ${media("frontyard", { cls: "" })}
        <div class="fork__veil"></div>
        <p class="label label--green">Maintenance</p>
        <h2 class="h2">Keep it the way<br>it was drawn.</h2>
        <p class="body-text">Defined residential and commercial programs, consistent crews, explicit scope — care held to a horticultural standard.</p>
        <span class="link">Explore Maintenance <span class="arr">&rarr;</span></span>
      </a>
    </div>
  </section>

  <section class="section snap-beat">
    <div class="wrap">
      <div class="idx-controls" data-reveal style="margin-bottom:clamp(2rem,4vw,3.5rem)">
        <div><p class="label">Selected Work</p><h2 class="h2" style="margin-top:.8rem">Proof, not promises.</h2></div>
        <a class="link" href="/work.html">All projects <span class="arr">&rarr;</span></a>
      </div>
      <div class="work-grid" data-reveal-group>
        ${featured.map((p, i) => workCard(p, i === 0)).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="section--tight snap-beat">
    <div class="wrap">
      <div data-reveal style="margin-bottom:2.5rem"><p class="label">The Process</p><h2 class="h2" style="margin-top:.8rem;max-width:18ch">Four steps. It ends where maintenance begins.</h2></div>
    </div>
    <div class="process" data-reveal-group>
      ${PROCESS.map((s) => `<div class="process-step">
        <div class="step-n">${s.n}</div>
        <h2 class="h2">${s.title}</h2>
        <p class="body-text" style="max-width:42ch">${s.body}</p>
      </div>`).join("\n      ")}
    </div>
  </section>

  <section class="refrain snap-beat" data-reveal>
    <p class="mark">Create <span class="pipe">|</span> Cultivate</p>
  </section>

  <section class="band band--screen snap-beat">
    ${media("treelights2", { cls: "" })}
    <div class="band__scrim"></div>
    <div class="band__content wrap" style="align-items:center;justify-content:center;text-align:center">
      <div data-reveal style="max-width:30ch">
        <h2 class="h1">Start a project.</h2>
        <p class="lead" style="margin:1.5rem auto 2.2rem">Tell us about the property. We'll walk it with you.</p>
        <a class="btn" href="/contact.html">Start a Project <span class="arr">&rarr;</span></a>
      </div>
    </div>
  </section>`;
  return page({ title: "Landscape Design, Build & Maintenance", description: "Greenturf is a turn-key landscape design-build studio in the Oklahoma City metro. One firm to design, build, and maintain your property — since 1996.", current: "", body, bodyClass: "is-home" });
}

function workCard(p, feature = false) {
  return `<article class="work-item${feature ? " is-feature" : ""}" data-cat="${p.cat}">
          <a href="/work/${p.slug}.html">
            ${media(p.hero, { cls: feature ? "media--wide" : "media--43" })}
            <div class="work-meta">
              <h3 class="h3">${p.title}</h3>
              <span class="tag">${p.cat === "residential" ? "Residential" : "Commercial"}</span>
            </div>
          </a>
        </article>`;
}

/* ============================== WORK INDEX ============================== */
function workIndex() {
  const placeholders = PROJECT_PLACEHOLDERS.map((p) => `<article class="work-item" data-cat="${p.cat}">
          ${placeholder(p.title, "media--43")}
          <div class="work-meta"><h3 class="h3" style="color:var(--ink-faint)">${p.title}</h3><span class="tag">${p.tag}</span></div>
        </article>`).join("\n        ");
  const body = `
  <section class="page-head wrap">
    <div data-reveal-group>
      <p class="label label--green">Work</p>
      <h1 class="h1" style="margin-top:1.2rem;max-width:16ch">The portfolio is the argument.</h1>
      <div class="body-text" style="margin-top:1.8rem"><p>Properties we designed, built, and in most cases still maintain. Filter by type, or open one to see how it was made.</p></div>
    </div>
  </section>

  <section class="section--tight wrap">
    <div class="idx-controls" data-filters data-reveal>
      <div class="filters">
        <button class="filter" data-filter="all" aria-pressed="true">All</button>
        <button class="filter" data-filter="residential" aria-pressed="false">Residential</button>
        <button class="filter" data-filter="commercial" aria-pressed="false">Commercial</button>
      </div>
      <span class="index-num">${PROJECTS.length + PROJECT_PLACEHOLDERS.length} projects</span>
    </div>
    <div class="work-grid" data-reveal-group>
      ${PROJECTS.map((p, i) => workCard(p, i === 0)).join("\n      ")}
      ${placeholders}
    </div>
  </section>

  ${ctaBand("Have a property in mind?", "Start a Project", "/contact.html", "stream")}`;
  return page({ title: "Work — Landscape Portfolio", description: "Selected Greenturf projects across the Oklahoma City metro — designed, built, and maintained. Residential and commercial landscape work.", current: "work", body });
}

/* ============================== PROJECT DETAIL ============================== */
function projectDetail(p) {
  const beats = [
    { n: "01", label: "Site & constraint", body: p.constraint },
    { n: "02", label: "Design intent", body: p.intent },
    { n: "03", label: "Build", body: p.build },
    { n: "04", label: "Result", body: p.result },
  ];
  const gal = p.gallery || [];
  const body = `
  <section class="hero" style="height:88svh;min-height:560px">
    ${media(p.hero, { cls: "", eager: true })}
    <div class="hero__scrim"></div>
    <div class="hero__inner wrap">
      <div data-reveal-group>
        <div class="crumbs"><a href="/work.html">Work</a><span class="sep">/</span><span>${p.cat === "residential" ? "Residential" : "Commercial"}</span></div>
        <h1 class="mega" style="font-size:clamp(2.8rem,9vw,8rem)">${p.title}</h1>
        <p class="hero__sub">${p.summary}</p>
      </div>
    </div>
  </section>

  <section class="section--tight wrap">
    <div class="beat-grid" data-reveal-group style="align-items:start">
      <div>
        <p class="label">Project</p>
        <p class="lead" style="margin-top:1rem">${p.summary}</p>
      </div>
      <dl style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem 2rem;align-self:start">
        <div><dt class="label--faint label">Location</dt><dd style="margin-top:.4rem">${p.location} <span class="index-num">[[confirm]]</span></dd></div>
        <div><dt class="label--faint label">Type</dt><dd style="margin-top:.4rem">${p.cat === "residential" ? "Residential" : "Commercial"}</dd></div>
        <div><dt class="label--faint label">Year</dt><dd style="margin-top:.4rem">${p.year}</dd></div>
        <div><dt class="label--faint label">Scope</dt><dd style="margin-top:.4rem">Design &middot; Build &middot; Maintain</dd></div>
      </dl>
    </div>
  </section>

  ${beats.map((b, i) => {
    const img = gal[(i + 1) % gal.length] || p.hero;
    const flip = i % 2 === 1;
    return `<section class="section--tight wrap">
    <div class="feature ${flip ? "feature--flip" : ""}" data-reveal-group>
      <div class="feature__media">${media(img, { cls: i === 0 ? "media--43" : "media--tall" })}</div>
      <div class="feature__copy">
        <p class="label"><span class="index-num">${b.n}</span> &nbsp; ${b.label}</p>
        <p class="h2" style="margin:1.2rem 0 1.4rem">${b.label}</p>
        <div class="body-text">${b.body}</div>
      </div>
    </div>
  </section>`;
  }).join("\n")}

  <section class="section--tight wrap">
    <p class="label" data-reveal style="margin-bottom:1.5rem">Gallery</p>
    <div class="work-grid" data-reveal-group>
      ${gal.map((g, i) => `<div class="work-item${i % 3 === 0 ? " is-feature" : ""}">${media(g, { cls: i % 3 === 0 ? "media--wide" : "media--43" })}</div>`).join("\n      ")}
    </div>
  </section>

  <section class="section--tight wrap">
    <div class="bridge" data-reveal>
      <div>
        <p class="label label--green">After the build</p>
        <p class="h3">We still maintain properties like this one — so they mature the way they were drawn.</p>
      </div>
      <a class="btn btn--ghost" href="/maintenance.html">Maintenance <span class="arr">&rarr;</span></a>
    </div>
  </section>

  ${ctaBand("Build something like it.", "Start a Project", "/contact.html", "firedusk")}`;
  return page({ title: `${p.title} — Work`, description: `${p.title}: ${p.summary}`, current: "work", body });
}

/* ============================== DESIGN & BUILD ============================== */
function designBuild() {
  const rows = ELEMENTS.map((e, i) => `<a class="svc-row" href="/design-build/${e.slug}.html">
        <span class="index-num">0${i + 1}</span>
        <div><h3 class="h3">${e.title}</h3><p class="svc-desc" style="margin-top:.5rem">${e.lead}</p></div>
        <span class="arr">&rarr;</span>
      </a>`).join("\n      ");
  const body = `
  <section class="band" style="height:78svh;min-height:560px">
    ${media("retwall", { cls: "", eager: true })}
    <div class="band__scrim"></div>
    <div class="band__content wrap" style="align-items:flex-end;padding-bottom:clamp(3rem,8vh,6rem)">
      <div data-reveal-group>
        <p class="label label--green">Design &amp; Build</p>
        <h1 class="mega" style="font-size:clamp(2.8rem,9vw,8rem);margin-top:1rem">Make something<br>that lasts.</h1>
      </div>
    </div>
  </section>

  <section class="section wrap">
    <div class="beat-grid beat-grid--narrow" data-reveal-group>
      <div class="beat-copy">
        <p class="label">Turn-key</p>
        <h2 class="h2">One vision, drawn and built by one firm.</h2>
        <div class="body-text"><p>Every element below is part of a single landscape, not a line on an order form. We resolve grade, hardscape, planting, water and light together — then build it with our own crews, accountable from the first cut to the final fixture.</p></div>
        <a class="link" href="/process.html" style="margin-top:1.5rem">Discovery &rarr; Design &rarr; Build &rarr; Cultivate <span class="arr">&rarr;</span></a>
      </div>
      <div>${media("watergarden", { cls: "media--tall" })}</div>
    </div>
  </section>

  <section class="section--tight wrap" id="elements">
    <p class="label" data-reveal style="margin-bottom:1.5rem">The elements of an outdoor environment</p>
    <div class="svc-list" data-reveal-group>
      ${rows}
    </div>
  </section>

  <section class="statement wrap" data-reveal>
    <p>The parts <span class="accent">belong</span> to each other.</p>
  </section>

  ${ctaBand("Start with the property.", "Start a Project", "/contact.html", "stream")}`;
  return page({ title: "Design & Build — Outdoor Kitchens, Fire, Patios, Water & Light", description: "Greenturf designs and builds outdoor kitchens, fire features, custom patios, water features, landscape lighting, irrigation and full landscape design across the OKC metro.", current: "build", body });
}

function elementPage(e) {
  const gal = e.gallery || [e.img];
  const others = ELEMENTS.filter((x) => x.slug !== e.slug).slice(0, 3);
  const body = `
  <section class="band" style="height:72svh;min-height:520px">
    ${media(e.img, { cls: "", eager: true })}
    <div class="band__scrim"></div>
    <div class="band__content wrap" style="align-items:flex-end;padding-bottom:clamp(3rem,8vh,6rem)">
      <div data-reveal-group>
        <div class="crumbs"><a href="/design-build.html">Design &amp; Build</a><span class="sep">/</span><span>${e.title}</span></div>
        <h1 class="mega" style="font-size:clamp(2.6rem,8vw,7rem)">${e.title}</h1>
        <p class="hero__sub">${e.lead}</p>
      </div>
    </div>
  </section>

  <section class="section wrap">
    <div class="feature" data-reveal-group>
      <div class="feature__media">${media(gal[1] || gal[0], { cls: "media--tall" })}</div>
      <div class="feature__copy">
        <p class="label">${e.seo}</p>
        <h2 class="h2" style="margin:1.2rem 0 1.4rem">${e.lead}</h2>
        <div class="body-text"><p>${e.body}</p></div>
        <a class="link" href="/contact.html" style="margin-top:1.6rem">Discuss your property <span class="arr">&rarr;</span></a>
      </div>
    </div>
  </section>

  <section class="section--tight wrap">
    <div class="work-grid" data-reveal-group>
      ${gal.map((g, i) => `<div class="work-item${i === 0 ? " is-feature" : ""}">${media(g, { cls: i === 0 ? "media--wide" : "media--43" })}</div>`).join("\n      ")}
    </div>
  </section>

  <section class="section--tight wrap">
    <div class="bridge" data-reveal>
      <div><p class="label label--green">Built, then kept</p><p class="h3">Every element we build, we can also maintain — so it lasts.</p></div>
      <a class="btn btn--ghost" href="/maintenance.html">Maintenance <span class="arr">&rarr;</span></a>
    </div>
  </section>

  <section class="section--tight wrap">
    <p class="label" data-reveal style="margin-bottom:1.5rem">More elements</p>
    <div class="svc-list" data-reveal-group>
      ${others.map((o, i) => `<a class="svc-row" href="/design-build/${o.slug}.html"><span class="index-num">0${i + 1}</span><div><h3 class="h3">${o.title}</h3><p class="svc-desc" style="margin-top:.5rem">${o.lead}</p></div><span class="arr">&rarr;</span></a>`).join("\n      ")}
    </div>
  </section>

  ${ctaBand("Bring us the property.", "Start a Project", "/contact.html", e.img)}`;
  return page({ title: e.title.replace(/&amp;/g, "&") + " — Design & Build", description: `${e.seo}. ${e.lead}`, current: "build", body });
}

/* ============================== PROCESS ============================== */
function processPage() {
  const body = `
  <section class="page-head wrap">
    <div data-reveal-group>
      <p class="label label--green">Process</p>
      <h1 class="h1" style="margin-top:1.2rem;max-width:18ch">Discovery, design, build — and then we stay.</h1>
      <div class="body-text" style="margin-top:1.8rem"><p>The work moves in four steps. It is drawn so the last step, Cultivate, hands the property to the same firm that made it — continuity, not an upsell.</p></div>
    </div>
  </section>
  <section class="process" data-reveal-group>
    ${PROCESS.map((s) => `<div class="process-step">
      <div class="step-n">${s.n}</div>
      <h2 class="h2">${s.title}</h2>
      <p class="body-text" style="max-width:46ch">${s.body}</p>
    </div>`).join("\n    ")}
  </section>
  <section class="statement wrap" data-reveal><p>It ends where <span class="accent">maintenance</span> begins.</p></section>
  ${ctaBand("Begin at Discovery.", "Start a Project", "/contact.html", "backslope")}`;
  return page({ title: "Process — Discovery to Cultivate", description: "Greenturf's four-step process: Discovery, Design, Build, Cultivate. One firm carries the property from first walk to long-term care.", current: "build", body });
}

/* ============================== MAINTENANCE ============================== */
function maintenance() {
  const body = `
  <section class="band" style="height:74svh;min-height:540px">
    ${media("frontyard", { cls: "", eager: true })}
    <div class="band__scrim"></div>
    <div class="band__content wrap" style="align-items:flex-end;padding-bottom:clamp(3rem,8vh,6rem)">
      <div data-reveal-group>
        <p class="label label--green">Maintenance</p>
        <h1 class="mega" style="font-size:clamp(2.8rem,9vw,8rem);margin-top:1rem">Keep it the way<br>it was drawn.</h1>
      </div>
    </div>
  </section>

  <section class="section wrap">
    <div class="beat-grid beat-grid--narrow" data-reveal-group>
      <div class="beat-copy">
        <p class="label">Philosophy of care</p>
        <h2 class="h2">A landscape is not finished. It is kept.</h2>
        <div class="body-text"><p>Maintenance is where the design proves out. We hold properties to a horticultural standard — pruned to form, timed to the plant, not to a calendar. Defined scope, consistent crews, one accountable firm.</p></div>
      </div>
      <div>${media("lawn", { cls: "media--tall" })}</div>
    </div>
  </section>

  <section class="section--tight wrap">
    <p class="label" data-reveal style="margin-bottom:1.5rem">Two worlds, split because the buyer and the proof differ</p>
    <div class="programs" data-reveal-group>
      <a class="program" href="/maintenance-residential.html">
        <p class="label--green label">Residential</p>
        <h3 class="h3">Programs for homes &amp; estates</h3>
        <div class="body-text" style="font-size:.95rem">Weekly lawn care through full estate horticulture, on a defined schedule.</div>
        <div class="program-foot"><span class="link">Residential Programs <span class="arr">&rarr;</span></span></div>
      </a>
      <a class="program" href="/maintenance-commercial.html">
        <p class="label--green label">Commercial</p>
        <h3 class="h3">Programs for property &amp; HOA</h3>
        <div class="body-text" style="font-size:.95rem">Contract grounds care with defined response windows and one invoice.</div>
        <div class="program-foot"><span class="link">Commercial Programs <span class="arr">&rarr;</span></span></div>
      </a>
    </div>
  </section>

  <section class="section--tight wrap">
    <div class="idx-controls" data-reveal style="border:0;padding:0;margin-bottom:2rem"><div><p class="label">Service Standards</p><h2 class="h2" style="margin-top:.8rem">What every program holds to.</h2></div><a class="link" href="/maintenance-standards.html">All standards <span class="arr">&rarr;</span></a></div>
    <div class="standards" data-reveal-group>
      ${STANDARDS.map((s) => `<div class="standard"><span class="index-num">${s.n}</span><h3>${s.title}</h3><p>${s.body}</p></div>`).join("\n      ")}
    </div>
  </section>

  <section class="section--tight wrap">
    <div class="bridge" data-reveal>
      <div><p class="label label--green">From the portfolio</p><p class="h3">Many properties we maintain, we also designed and built.</p></div>
      <a class="btn btn--ghost" href="/work.html">See the Work <span class="arr">&rarr;</span></a>
    </div>
  </section>

  ${ctaBand("Request a maintenance quote.", "Request a Quote", "/contact.html", "spruce2")}`;
  return page({ title: "Maintenance — Residential & Commercial Grounds Care", description: "Greenturf landscape maintenance in the OKC metro: defined residential and commercial programs, consistent crews, explicit scope, held to a horticultural standard.", current: "maintain", body });
}

function maintRes() {
  const body = maintProgramPage({
    crumb: "Residential Programs",
    eyebrow: "Maintenance / Residential",
    title: "Residential Programs",
    lead: "Care for homes and estates, on a defined schedule.",
    img: "frontyard",
    programs: MAINT_RES,
    intro: "Three levels, from weekly lawn care to full estate horticulture. Each states exactly what is included so there is never a question of what gets done.",
  });
  return page({ title: "Residential Maintenance Programs", description: "Residential landscape maintenance programs in the OKC metro — weekly lawn care, full property care, and estate horticulture. Defined scope, consistent crews.", current: "maintain", body });
}
function maintCom() {
  const body = maintProgramPage({
    crumb: "Commercial Programs",
    eyebrow: "Maintenance / Commercial",
    title: "Commercial Programs",
    lead: "Contract grounds care, held to a curb-appeal standard.",
    img: "lawn",
    programs: MAINT_COM,
    intro: "Grounds and HOA contracts with defined response windows, one invoice and one accountable firm. The property looks managed because it is.",
  });
  return page({ title: "Commercial & HOA Maintenance Programs", description: "Commercial and HOA landscape maintenance in the OKC metro — contract grounds care, seasonal color, irrigation management, defined response windows.", current: "maintain", body });
}
function maintProgramPage({ crumb, eyebrow, title, lead, img, programs, intro }) {
  return `
  <section class="page-head wrap">
    <div class="crumbs" data-reveal><a href="/maintenance.html">Maintenance</a><span class="sep">/</span><span>${crumb}</span></div>
    <div data-reveal-group>
      <p class="label label--green">${eyebrow}</p>
      <h1 class="h1" style="margin-top:1.2rem">${title}</h1>
      <div class="body-text" style="margin-top:1.8rem"><p>${intro}</p></div>
    </div>
  </section>
  <section class="section--tight wrap">
    <div class="programs" data-reveal-group>
      ${programs.map((p) => `<div class="program">
        <p class="label--green label">${p.note}</p>
        <h3 class="h3">${p.name}</h3>
        <ul class="checks">${p.checks.map((c) => `<li>${c}</li>`).join("")}</ul>
        <div class="program-foot"><a class="link" href="/contact.html">Request a quote <span class="arr">&rarr;</span></a></div>
      </div>`).join("\n      ")}
    </div>
  </section>
  <section class="section--tight wrap"><div class="bridge" data-reveal><div><p class="label label--green">Standards</p><p class="h3">Every program is held to the same service standards.</p></div><a class="btn btn--ghost" href="/maintenance-standards.html">Service Standards <span class="arr">&rarr;</span></a></div></section>
  ${ctaBand("Request a maintenance quote.", "Request a Quote", "/contact.html", img)}`;
}

function maintStandards() {
  const body = `
  <section class="page-head wrap">
    <div class="crumbs" data-reveal><a href="/maintenance.html">Maintenance</a><span class="sep">/</span><span>Service Standards</span></div>
    <div data-reveal-group>
      <p class="label label--green">Maintenance / Standards</p>
      <h1 class="h1" style="margin-top:1.2rem;max-width:16ch">What's included, and what we hold to.</h1>
      <div class="body-text" style="margin-top:1.8rem"><p>Every Greenturf program — residential or commercial — is governed by the same four standards. They are the difference between mowing a property and keeping it.</p></div>
    </div>
  </section>
  <section class="section--tight wrap">
    <div class="standards" data-reveal-group>
      ${STANDARDS.map((s) => `<div class="standard"><span class="index-num">${s.n}</span><h3>${s.title}</h3><p>${s.body}</p></div>`).join("\n      ")}
    </div>
  </section>
  <section class="statement wrap" data-reveal><p>Mow a property, or <span class="accent">keep</span> it.</p></section>
  ${ctaBand("Hold your property to it.", "Request a Quote", "/contact.html", "spruce")}`;
  return page({ title: "Service Standards — What's Included", description: "Greenturf maintenance service standards: defined scope, consistent crews, a horticultural standard, and single-firm accountability.", current: "maintain", body });
}

/* ============================== ABOUT ============================== */
function about() {
  const body = `
  <section class="page-head wrap">
    <div data-reveal-group>
      <p class="label label--green">About / Story &amp; Heritage</p>
      <h1 class="h1" style="margin-top:1.2rem;max-width:18ch">Founded in 1996 on one conviction.</h1>
    </div>
  </section>

  <section class="band" style="height:70svh;min-height:480px">
    ${media("spruce", { cls: "" })}
    <div class="band__scrim band__scrim--soft"></div>
    <div class="band__content wrap" style="align-items:flex-end;padding-bottom:clamp(2.5rem,6vh,5rem)">
      <p class="lead" data-reveal style="max-width:40ch">That landscaping could be done with discipline, professionalism, and excellence.</p>
    </div>
  </section>

  <section class="section wrap">
    <div class="beat-grid" data-reveal-group style="align-items:start">
      <div class="beat-copy">
        <p class="label">The founder</p>
        <h2 class="h2">Tim McMiller built it as a trade.</h2>
      </div>
      <div class="body-text" style="font-size:var(--t-lead);line-height:1.5;color:var(--ink)">
        <p>In 1996, Tim McMiller started Greenturf on the belief that a landscape company could be held to the standard of any serious craft. Not mow-and-blow. Not a design on paper handed to someone else to build. One firm, accountable for the whole thing.</p>
        <p>[[FLAG: replace with client's authentic founding narrative and milestones.]]</p>
      </div>
    </div>
  </section>

  <section class="section--tight wrap">
    <div class="beat-grid beat-grid--narrow" data-reveal-group>
      <div class="beat-copy"><p class="label">The headquarters</p><h2 class="h2">Our own yard is the argument.</h2><div class="body-text"><p>Stacked-stone walls, steel planters, lava-rock beds, sculptural specimens and feature boulders — lit at night. We build to the standard we keep ourselves to.</p></div></div>
      <div>${media("firedusk", { cls: "media--tall" })}</div>
    </div>
  </section>

  <section class="section--tight wrap">
    <div class="programs" data-reveal-group style="grid-template-columns:repeat(3,1fr)">
      <a class="program" href="/about-philosophy.html"><p class="label--green label">Philosophy</p><h3 class="h3">Approach</h3><div class="body-text" style="font-size:.95rem">The designer–client relationship, and the turn-key vision.</div><div class="program-foot"><span class="link">Read <span class="arr">&rarr;</span></span></div></a>
      <a class="program" href="/about-values.html"><p class="label--green label">Values</p><h3 class="h3">What we hold</h3><div class="body-text" style="font-size:.95rem">Discipline, excellence, stewardship — and the ethos beneath the work.</div><div class="program-foot"><span class="link">Read <span class="arr">&rarr;</span></span></div></a>
      <a class="program" href="/about-team.html"><p class="label--green label">Team</p><h3 class="h3">The people</h3><div class="body-text" style="font-size:.95rem">The studio, the build crews, and the people who keep your property.</div><div class="program-foot"><span class="link">Meet them <span class="arr">&rarr;</span></span></div></a>
    </div>
  </section>

  <section class="refrain" data-reveal><p class="mark">Create <span class="pipe">|</span> Cultivate</p></section>
  ${ctaBand("Work with the studio.", "Start a Project", "/contact.html", "watergarden")}`;
  return page({ title: "About — Story & Heritage", description: "Greenturf was founded in 1996 by Tim McMiller on a conviction that landscaping could be done with discipline, professionalism, and excellence.", current: "about", body });
}

function aboutPhilosophy() {
  const body = `
  <section class="page-head wrap">
    <div class="crumbs" data-reveal><a href="/about.html">About</a><span class="sep">/</span><span>Philosophy &amp; Approach</span></div>
    <div data-reveal-group>
      <p class="label label--green">About / Philosophy</p>
      <h1 class="h1" style="margin-top:1.2rem;max-width:18ch">A common vision, then the work to realize it.</h1>
    </div>
  </section>
  <section class="section wrap">
    <div class="beat-grid" data-reveal-group style="align-items:start">
      <div class="beat-copy"><p class="label">The relationship</p><h2 class="h2">Designer and client, one vision.</h2></div>
      <div class="body-text" style="font-size:var(--t-lead);line-height:1.5;color:var(--ink)">
        <p>Good landscapes come from a relationship, not a transaction. We design with the client until the vision is genuinely shared — then we are the firm that builds it and the firm that keeps it.</p>
        <p>Because one company carries the property from first walk to long-term care, the vision survives. Nothing is reinterpreted by a stranger. The property matures toward the drawing, not away from it.</p>
        <p>[[FLAG: replace with client's authentic philosophy copy.]]</p>
      </div>
    </div>
  </section>
  <section class="band" style="height:64svh;min-height:440px">${media("backslope", { cls: "" })}<div class="band__scrim band__scrim--soft"></div></section>
  <section class="statement wrap" data-reveal><p>One firm. <span class="accent">One vision.</span> Start to finish.</p></section>
  ${ctaBand("Begin the conversation.", "Start a Project", "/contact.html", "raisedbed")}`;
  return page({ title: "Philosophy & Approach", description: "Greenturf's approach: a shared vision between designer and client, realized turn-key by one accountable firm from design through long-term care.", current: "about", body });
}

function aboutValues() {
  const body = `
  <section class="page-head wrap">
    <div class="crumbs" data-reveal><a href="/about.html">About</a><span class="sep">/</span><span>Values</span></div>
    <div data-reveal-group>
      <p class="label label--green">About / Values</p>
      <h1 class="h1" style="margin-top:1.2rem;max-width:16ch">What governs the work.</h1>
    </div>
  </section>
  <section class="section--tight wrap">
    <div class="values" data-reveal-group>
      ${VALUES.map((v, i) => `<div class="value-row"><span class="index-num">0${i + 1}</span><h3 class="h3">${v.t}</h3><p>${v.body}</p></div>`).join("\n      ")}
    </div>
  </section>
  <section class="refrain" data-reveal><p class="mark">Create <span class="pipe">|</span> Cultivate</p></section>
  ${ctaBand("Hold us to it.", "Start a Project", "/contact.html", "spruce2")}`;
  return page({ title: "Values", description: "The values that govern Greenturf: discipline, excellence, stewardship, and the quiet ethos of Create | Cultivate.", current: "about", body });
}

function aboutTeam() {
  const body = `
  <section class="page-head wrap">
    <div class="crumbs" data-reveal><a href="/about.html">About</a><span class="sep">/</span><span>Team</span></div>
    <div data-reveal-group>
      <p class="label label--green">About / Team</p>
      <h1 class="h1" style="margin-top:1.2rem;max-width:18ch">The people who design, build, and keep it.</h1>
      <div class="body-text" style="margin-top:1.8rem"><p>[[FLAG: team members below are placeholders — supply real names, roles and portraits.]]</p></div>
    </div>
  </section>
  <section class="section--tight wrap">
    <div class="team-grid" data-reveal-group>
      ${TEAM.map((m) => `<div class="team-card">${placeholder("Team portrait", "media--tall")}<h3>${m.name}</h3><p class="role">${m.role}</p></div>`).join("\n      ")}
    </div>
  </section>
  ${ctaBand("Work with them.", "Start a Project", "/contact.html", "stream2")}`;
  return page({ title: "Team", description: "The Greenturf studio, build crews, and maintenance teams who carry a property from design through long-term care.", current: "about", body });
}

/* ============================== CONTACT ============================== */
function contact() {
  const body = `
  <section class="page-head wrap">
    <div data-reveal-group>
      <p class="label label--green">Contact</p>
      <h1 class="h1" style="margin-top:1.2rem;max-width:16ch">Tell us about the property.</h1>
      <div class="body-text" style="margin-top:1.8rem"><p>Two ways in: start a design-build project, or request a maintenance quote. We'll walk the site with you.</p></div>
    </div>
  </section>
  <section class="section--tight wrap">
    <div class="contact-grid">
      <form class="contact-form" data-reveal-group onsubmit="return false">
        <div class="field"><label for="intent">I want to</label>
          <select id="intent" name="intent"><option>Start a design-build project</option><option>Request a maintenance quote</option><option>Something else</option></select></div>
        <div class="field"><label for="name">Name</label><input id="name" name="name" type="text" autocomplete="name"></div>
        <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email"></div>
        <div class="field"><label for="phone">Phone</label><input id="phone" name="phone" type="tel" autocomplete="tel"></div>
        <div class="field"><label for="prop">Property type</label>
          <select id="prop" name="prop"><option>Residential</option><option>Commercial / HOA</option></select></div>
        <div class="field"><label for="msg">About the property</label><textarea id="msg" name="msg" placeholder="Where it is, what you have in mind."></textarea></div>
        <button class="btn" type="submit">Send <span class="arr">&rarr;</span></button>
        <p class="index-num" style="margin-top:1rem">[[FLAG: wire this form to a real endpoint / inbox.]]</p>
      </form>
      <aside class="contact-aside" data-reveal-group>
        <div class="ci"><p class="label--faint label">Studio</p><p class="h3" style="margin-top:.5rem">Greenturf Inc.</p><p style="color:var(--ink-soft)">${CONTACT.region}</p></div>
        <div class="ci"><p class="label--faint label">Call</p><p style="margin-top:.5rem"><a href="tel:${CONTACT.phoneHref}">${CONTACT.phone}</a></p></div>
        <div class="ci"><p class="label--faint label">Email</p><p style="margin-top:.5rem"><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p></div>
        <div class="ci"><p class="label--faint label">Serving</p><p style="margin-top:.5rem;color:var(--ink-soft)">The Oklahoma City metro and surrounding communities.</p></div>
        <p class="index-num">[[FLAG: confirm phone, email and address.]]</p>
      </aside>
    </div>
  </section>`;
  return page({ title: "Contact — Start a Project or Request a Quote", description: "Start a design-build project or request a maintenance quote with Greenturf, serving the Oklahoma City metro.", current: "", body });
}

/* ------------------------------ shared band ------------------------------ */
function ctaBand(headline, label, href, img) {
  return `<section class="band" style="height:70svh;min-height:460px">
    ${media(img, { cls: "" })}
    <div class="band__scrim"></div>
    <div class="band__content wrap" style="align-items:center;justify-content:center;text-align:center">
      <div data-reveal style="max-width:28ch">
        <h2 class="h1" style="font-size:clamp(2.2rem,6vw,5rem)">${headline}</h2>
        <a class="btn" style="margin-top:2rem" href="${href}">${label} <span class="arr">&rarr;</span></a>
      </div>
    </div>
  </section>`;
}

/* ============================== BUILD ============================== */
async function build() {
  if (existsSync(OUT)) await rm(OUT, { recursive: true, force: true });
  await mkdir(path.join(OUT, "work"), { recursive: true });
  await mkdir(path.join(OUT, "design-build"), { recursive: true });
  await mkdir(path.join(OUT, "assets", "css"), { recursive: true });
  await mkdir(path.join(OUT, "assets", "js"), { recursive: true });
  await mkdir(path.join(OUT, "assets", "img"), { recursive: true });

  const pages = {
    "index.html": home(),
    "work.html": workIndex(),
    "design-build.html": designBuild(),
    "process.html": processPage(),
    "maintenance.html": maintenance(),
    "maintenance-residential.html": maintRes(),
    "maintenance-commercial.html": maintCom(),
    "maintenance-standards.html": maintStandards(),
    "about.html": about(),
    "about-philosophy.html": aboutPhilosophy(),
    "about-values.html": aboutValues(),
    "about-team.html": aboutTeam(),
    "contact.html": contact(),
  };
  for (const p of PROJECTS) pages[`work/${p.slug}.html`] = projectDetail(p);
  for (const e of ELEMENTS) pages[`design-build/${e.slug}.html`] = elementPage(e);

  for (const [rel, html] of Object.entries(pages)) {
    await writeFile(path.join(OUT, rel), html, "utf8");
  }

  // assets
  await copyFile(path.join(__dir, "assets", "css", "site.css"), path.join(OUT, "assets", "css", "site.css"));
  await copyFile(path.join(__dir, "assets", "js", "site.js"), path.join(OUT, "assets", "js", "site.js"));
  const imgs = (await readdir(__dir)).filter((f) => f.endsWith(".jpg"));
  for (const f of imgs) await copyFile(path.join(__dir, f), path.join(OUT, "assets", "img", f));

  console.log(`Built ${Object.keys(pages).length} pages + ${imgs.length} images -> dist/`);
}
build().catch((e) => { console.error(e); process.exit(1); });
