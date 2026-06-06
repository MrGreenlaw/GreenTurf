// =========================================================================
// GREENTURF — content & data
// Copy is written in brand voice: short, declarative, unhedged (brief §7).
// Where real client copy is unknown it is marked [[FLAG]] in comments.
// Photography is Greenturf's real work; `ph` is a hand-assigned dominant
// tone for the fade-up (brief §5 — no AI/stock filler).
// =========================================================================

// ---- contact ([[FLAG]] phone/email/address are placeholders — confirm) ----
export const CONTACT = {
  phone: "(405) 000-0000",          // [[FLAG]] placeholder
  phoneHref: "+14050000000",        // [[FLAG]] placeholder
  email: "studio@greenturf.com",    // [[FLAG]] placeholder
  region: "Oklahoma City Metro",
  address: "Oklahoma City, OK",      // [[FLAG]] placeholder
};

// ---- curated imagery (the best of the 50+; not all are used) ----
export const IMG = {
  // night / drama — these lead the dark editorial aesthetic
  treelights:   { file: "hl1.jpg", ph: "#1a1510", alt: "A mature tree fully wrapped in warm string lights against a black winter night." },
  treelights2:  { file: "hl2.jpg", ph: "#1c1409", alt: "Close detail of a tree canopy strung with lights, autumn leaves catching the glow." },
  firedusk:     { file: "of5.jpg", ph: "#26241a", alt: "A stacked-stone fire feature burning at dusk, two glasses of wine on the patio edge." },
  fireflame:    { file: "of3.jpg", ph: "#4a3a26", alt: "Square stacked-stone fire pit with flames, wet flagstone patio after rain." },
  firepatio:    { file: "ls18.jpg", ph: "#2a261f", alt: "Fire feature and seating wall on a rain-darkened flagstone patio at evening." },
  // water
  bridge:       { file: "ls7-2.jpg", ph: "#85806c", alt: "A cut-stone slab bridge spanning a boulder-lined stream." },
  stream:       { file: "ls9-1.jpg", ph: "#6d7156", alt: "A constructed stream stepping over granite boulders, lit at the falls." },
  stream2:      { file: "ls10-1.jpg", ph: "#767a63", alt: "Tiered waterfalls running between river boulders into a planted bed." },
  falls:        { file: "ls11.jpg", ph: "#5e6346", alt: "A low waterfall flanked by silver and flowering plantings beside a paver walk." },
  // gardens / full landscape
  watergarden:  { file: "ls2-1.jpg", ph: "#5b593e", alt: "A residential water garden: brick paving, feature boulders, mature shade trees." },
  raisedbed:    { file: "ls5-1.jpg", ph: "#695944", alt: "A stacked-stone raised planting bed wrapping a brick paver path." },
  backslope:    { file: "ls6.jpg", ph: "#5d6843", alt: "A graded back lawn falling to a planted patio and stream beneath shade trees." },
  pathwall:     { file: "ls12-1.jpg", ph: "#6a5d47", alt: "A brick paver path edged by a river-rock retaining wall and mixed plantings." },
  spruce:       { file: "ls16.jpg", ph: "#3e5135", alt: "Blue spruce, clipped hedge and red begonias set against an ivy-covered brick wall." },
  // hardscape / walls
  retwall:      { file: "rw2.jpg", ph: "#695b45", alt: "A curved segmental retaining wall holding a planted bed above a paver walk." },
  paverpath:    { file: "pp2.jpg", ph: "#695140", alt: "A brick paver walk rising between two low stone retaining walls." },
  // maintenance / color
  lawn:         { file: "lm1.jpg", ph: "#59693d", alt: "A striped, freshly mown front lawn framing a brick home." },
  frontyard:    { file: "lm2.jpg", ph: "#586240", alt: "A maintained front landscape: mown lawn, shade tree, banked red color." },
  colorbed:     { file: "sc3.jpg", ph: "#495936", alt: "A mounded mass planting of white, red and pink impatiens beneath trees." },
  spruce2:      { file: "sc4.jpg", ph: "#4d5d3b", alt: "Blue spruce and a manicured lawn opening toward distant seasonal color." },
  seasonal:     { file: "sc8.jpg", ph: "#595137", alt: "Sweeping beds of mixed impatiens flowing beneath mature trees at a brick home." },
};

// ---- top-level navigation (the lifecycle, not a CMS default) ----
export const NAV = [
  { key: "work",    label: "Work",          href: "/work.html" },
  { key: "build",   label: "Design &amp; Build", href: "/design-build.html" },
  { key: "maintain",label: "Maintenance",   href: "/maintenance.html" },
  { key: "about",   label: "About",         href: "/about.html" },
];

// ---- the four-step process; must terminate in Cultivate (brief §3) ----
export const PROCESS = [
  { n: "01", title: "Discovery", body: "We walk the site, read the grade and light, and learn how you intend to live in it. Nothing is drawn until the property is understood." },
  { n: "02", title: "Design", body: "A single, resolved plan — hardscape, planting, water, light — drawn to one vision rather than assembled from parts. You see it before it is built." },
  { n: "03", title: "Build", body: "Our own crews execute the plan. Stone, steel, grade and irrigation set to standard. One company accountable from first cut to final light." },
  { n: "04", title: "Cultivate", body: "The build hands off to care. The same firm that made the property keeps it — so it matures the way it was drawn, not away from it." },
];

// ---- Design & Build elements (each also a local-SEO landing page) ----
export const ELEMENTS = [
  {
    slug: "outdoor-kitchens",
    title: "Outdoor Kitchens",
    seo: "Outdoor Kitchen Design &amp; Construction in Oklahoma City",
    lead: "A working kitchen built into the landscape, not bolted onto the patio.",
    body: "Masonry counters, integrated grills and storage, run for power, gas and water from the start. Detailed to sit with the stone and steel of the rest of the property.",
    img: "firepatio", gallery: ["firepatio", "retwall", "paverpath"],
  },
  {
    slug: "fire-features",
    title: "Fireplaces &amp; Fire Features",
    seo: "Outdoor Fireplaces &amp; Fire Pits — Oklahoma City Metro",
    lead: "The reason the yard stays in use after dark.",
    body: "Stacked-stone fire pits and built fireplaces, set on flagstone with seating walls that hold the room together. Gas or wood, engineered to draw and to last.",
    img: "fireflame", gallery: ["fireflame", "firedusk", "firepatio"],
  },
  {
    slug: "patios-hardscape",
    title: "Custom Patios &amp; Hardscape",
    seo: "Custom Paver Patios, Walls &amp; Hardscape in OKC",
    lead: "The structure everything else is planted around.",
    body: "Paver patios, stacked-stone retaining and seating walls, steps and stone paths — set to grade for drainage first, then drawn for the way the space is moved through.",
    img: "retwall", gallery: ["retwall", "paverpath", "pathwall", "bridge"],
  },
  {
    slug: "landscape-lighting",
    title: "Landscape Lighting",
    seo: "Landscape &amp; Architectural Lighting — Oklahoma City",
    lead: "The property, photographed at night.",
    body: "Low-voltage lighting that grazes stone, lifts a specimen tree out of the dark, and makes the walks safe. Designed as a layer of the landscape, not an afterthought on a timer.",
    img: "treelights", gallery: ["treelights", "treelights2", "firedusk"],
  },
  {
    slug: "water-features",
    title: "Water Features",
    seo: "Ponds, Streams &amp; Waterfalls — OKC Metro",
    lead: "Moving water, built to read as if it was always there.",
    body: "Constructed streams, waterfalls and ponds set among placed boulders and stone crossings. Engineered circulation, naturalistic result.",
    img: "stream", gallery: ["stream", "stream2", "falls", "bridge", "watergarden"],
  },
  {
    slug: "irrigation",
    title: "Irrigation",
    seo: "Irrigation System Design &amp; Installation — Oklahoma City",
    lead: "The system that keeps the investment alive.",
    body: "Zoned, pressure-balanced irrigation matched to soil, sun and planting. Installed with the build so coverage is designed in, not retrofitted around finished beds.",
    img: "lawn", gallery: ["lawn", "frontyard", "spruce2"],
  },
  {
    slug: "landscape-design",
    title: "Full Landscape Design",
    seo: "Full-Service Landscape Design — Oklahoma City Metro",
    lead: "One plan for the whole property.",
    body: "Grade, planting, hardscape, water and light resolved together into a single landscape — so the parts belong to each other instead of competing.",
    img: "watergarden", gallery: ["watergarden", "raisedbed", "backslope", "spruce", "pathwall"],
  },
];

// ---- Maintenance programs ----
export const MAINT_RES = [
  { name: "Essential Lawn Care", note: "Weekly", checks: ["Mow, edge, and blow on a fixed schedule", "Seasonal fertilization and weed control", "Bed and turf weed management"] },
  { name: "Full Property Care", note: "Year-round", checks: ["Everything in Essential Lawn Care", "Shrub and ornamental pruning to form", "Seasonal color rotation", "Bed cleanup and fresh mulch", "Irrigation checks and adjustment"] },
  { name: "Estate Program", note: "Bespoke", checks: ["Dedicated account and crew", "Custom horticultural calendar", "Lighting and water-feature upkeep", "Specimen-tree care", "Single point of contact"] },
];
export const MAINT_COM = [
  { name: "Commercial Grounds", note: "Contract", checks: ["Scheduled mowing and detail of all turf", "Litter and hardscape blow-down", "Defined response windows", "Single invoice, single contact"] },
  { name: "Property &amp; HOA Management", note: "Contract", checks: ["Common-area turf, beds and trees", "Seasonal color programs", "Irrigation management and reporting", "Storm response", "Curb-appeal standards held year-round"] },
];
export const STANDARDS = [
  { n: "01", title: "Defined scope", body: "Every program states exactly what is included and on what cadence. No ambiguity about what gets done." },
  { n: "02", title: "Consistent crews", body: "The same trained crews return to your property, so it is cared for by people who know it." },
  { n: "03", title: "Horticultural standard", body: "Pruned to the plant's form and timed to its biology — not cut to a calendar that ignores it." },
  { n: "04", title: "Accountable", body: "One company, one contact. The firm that holds the contract is the firm on your property." },
];

// ---- Values ----
export const VALUES = [
  { k: "Discipline", t: "Discipline", body: "The founding conviction, since 1996: that landscaping could be held to the standards of a real trade. It still governs every crew and every cut." },
  { k: "Excellence", t: "Excellence", body: "We build to the standard of our own headquarters — stacked stone, steel, specimen plantings — and maintain to it. The work is the proof." },
  { k: "Stewardship", t: "Stewardship", body: "A landscape is alive. We design for how it matures and stay to tend it, so it is better in ten years than on the day it was finished." },
  { k: "Faith", t: "Create | Cultivate", body: "[[FLAG: confirm client's preferred articulation of the faith thread]] A quiet ethos that runs under the work — to create well and to cultivate what we make." },
];

// ---- Team ([[FLAG]] all team members are placeholders — supply real names/photos) ----
export const TEAM = [
  { name: "Tim McMiller", role: "Founder", img: null },
  { name: "[[Name]]", role: "Design Director", img: null },
  { name: "[[Name]]", role: "Build Superintendent", img: null },
  { name: "[[Name]]", role: "Maintenance Director", img: null },
  { name: "[[Name]]", role: "Account Lead", img: null },
  { name: "[[Name]]", role: "Horticulturist", img: null },
];

// ---- Portfolio. Real-photo-backed projects + clearly-flagged placeholders.
// [[FLAG]] project names, locations, years and narrative specifics are
// working copy — confirm with client. Photos are real Greenturf work. ----
export const PROJECTS = [
  {
    slug: "water-garden-residence",
    title: "Water Garden Residence",
    cat: "residential",
    location: "Oklahoma City, OK", // [[FLAG]]
    year: "—",                     // [[FLAG]]
    feature: true,
    hero: "watergarden",
    summary: "A flat suburban back yard rebuilt around moving water, placed boulders and a continuous brick walk.",
    constraint: "A featureless, shaded back yard with mature trees to protect and grade that held water against the house.",
    intent: "Make water the organizing idea — a stream and falls drawn through the site, with paving that lets the whole yard be walked.",
    build: "Constructed stream and waterfalls over placed granite boulders, a cut-stone crossing, river-rock retaining and brick paver paths set to drain.",
    result: "A back yard that reads as if the water was always there — and one the family uses from the patio to the far beds.",
    gallery: ["watergarden", "stream", "stream2", "bridge", "falls", "pathwall"],
  },
  {
    slug: "fireside-terrace",
    title: "Fireside Terrace",
    cat: "residential",
    location: "Edmond, OK", // [[FLAG]]
    year: "—",             // [[FLAG]]
    feature: false,
    hero: "firedusk",
    summary: "A flagstone terrace built around a stacked-stone fire feature and seating wall, lit for the evening.",
    constraint: "An under-used back patio with no reason to be outside after dark.",
    intent: "Give the yard a center — fire, seating and light — so the evening is the point.",
    build: "Stacked-stone fire feature and seating wall, flagstone terrace set to grade, banked seasonal color and low-voltage lighting.",
    result: "The part of the property the household now lives in most.",
    gallery: ["firedusk", "fireflame", "firepatio", "retwall"],
  },
  {
    slug: "raised-stone-garden",
    title: "Raised Stone Garden",
    cat: "residential",
    location: "Nichols Hills, OK", // [[FLAG]]
    year: "—",
    feature: false,
    hero: "raisedbed",
    summary: "Stacked-stone raised beds and a looping brick path that turn a sloped lot into walkable garden rooms.",
    constraint: "A back lot that fell away too sharply to plant or use.",
    intent: "Hold the grade in stone and carve the slope into level, planted rooms joined by a single path.",
    build: "Stacked-stone retaining and raised beds, brick paver paths, graded lawn and layered ornamental planting.",
    result: "A garden that is walked end to end instead of looked at from the house.",
    gallery: ["raisedbed", "backslope", "pathwall", "spruce"],
  },
  {
    slug: "front-landscape-color",
    title: "Front Landscape & Seasonal Color",
    cat: "residential",
    location: "Oklahoma City, OK", // [[FLAG]]
    year: "—",
    feature: false,
    hero: "seasonal",
    summary: "A street-facing landscape rebuilt for year-round structure and rotating seasonal color.",
    constraint: "Tired foundation planting with no structure and no curb presence.",
    intent: "Build a permanent frame of evergreen and specimen plantings, then carry color through the seasons inside it.",
    build: "Specimen blue spruce and clipped structure, edged beds, striped turf and mass seasonal color rotation.",
    result: "A front that holds its line in winter and fills with color the rest of the year.",
    gallery: ["seasonal", "spruce", "colorbed", "frontyard", "lawn"],
  },
  {
    slug: "evening-lighting",
    title: "Evening Lighting",
    cat: "residential",
    location: "Oklahoma City, OK", // [[FLAG]]
    year: "—",
    feature: false,
    hero: "treelights",
    summary: "A mature property lit as a single composition — specimen trees, canopy and walks after dark.",
    constraint: "A handsome property that disappeared every night at sundown.",
    intent: "Treat light as a layer of the landscape — lift the trees, graze the structure, make the walks safe.",
    build: "Specimen tree wrapping and low-voltage architectural lighting designed and installed as one scheme.",
    result: "A property that is, if anything, better at night than in daylight.",
    gallery: ["treelights", "treelights2", "firedusk"],
  },
];

// placeholder cards to fill out the index to the planned 8–12 (brief §5)
export const PROJECT_PLACEHOLDERS = [
  { cat: "commercial", title: "Commercial Grounds", tag: "Commercial" },
  { cat: "commercial", title: "HOA Common Areas", tag: "Commercial" },
  { cat: "residential", title: "Estate Landscape", tag: "Residential" },
];
