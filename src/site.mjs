// Shared site data and layout for Charis Property Solutions
import { SETTINGS } from "./content.mjs";
export const SITE = {
  ...SETTINGS,
  url: (process.env.SITE_URL || "https://pact1-app.github.io/charis-site").replace(/\/$/, ""),
  phone: String(SETTINGS.phone || "").trim(),
  phoneHref: String(SETTINGS.phone || "").replace(/[^\d+]/g, "").replace(/^(\d{10})$/, "+1$1"),
  areas: SETTINGS.areas || [],
  counties: SETTINGS.counties || [],
};

export const NAV = [
  ["Midterm Rentals", "/midterm-rentals.html"],
  ["Sell Your House", "/sell-your-house.html"],
  ["Investors", "/investors.html"],
  ["Projects", "/projects.html"],
  ["Videos", "/videos.html"],
  ["Blog", "/blog/"],
  ["About", "/about.html"],
];

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

import fs from "node:fs";
export function img(name, alt, { cls = "", eager = false, sizes = "(max-width: 760px) 100vw, 50vw", w = 1600, h = 1067 } = {}) {
  name = String(name || "hero-home");
  const m = name.match(/^\/img\/([\w-]+)\.webp$/);
  if (m && fs.existsSync(`public/img/${m[1]}-sm.webp`)) name = m[1];
  else if (name.startsWith("/") || /^https?:/.test(name)) return `<img class="${cls}" src="${esc(name)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" style="object-fit:cover">`;
  return `<img class="${cls}" src="/img/${name}.webp" srcset="/img/${name}-sm.webp 720w, /img/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": SITE.url + "/#business",
  name: SITE.name,
  legalName: SITE.legal,
  description: "Furnished midterm rentals, cash home buying, renovation, and small multifamily investing in Montgomery and Greene Counties, Ohio.",
  url: SITE.url + "/",
  logo: SITE.url + "/brand/logo-stack.png",
  image: SITE.url + "/img/hero-home.webp",
  email: SITE.email,
  ...(SITE.phone ? { telephone: SITE.phoneHref } : {}),
  address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.region, postalCode: SITE.zip, addressCountry: "US" },
  areaServed: [...SITE.areas.map((c) => ({ "@type": "City", name: c + ", OH" })), ...SITE.counties.map((c) => ({ "@type": "AdministrativeArea", name: c + ", Ohio" }))],
  knowsAbout: ["Midterm rentals", "Furnished rentals", "Cash home buying", "Home renovation", "Multifamily real estate", "Real estate investing"],
};

const ICON = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};
export { ICON };

export function layout({ path, title, description, body, ld = [], ogImage = "/img/hero-home.webp", noindex = false, active = "" }) {
  const canonical = SITE.url + path;
  const nav = NAV.map(([label, href]) => `<a href="${href}"${active === href ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  const lds = [ORG_LD, ...ld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${canonical}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1f4f3d">
<meta name="geo.region" content="US-OH">
<meta name="geo.placename" content="Dayton">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://api.fontshare.com" crossorigin>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=zodiak@400,500,700&f[]=general-sans@400,500,600&display=swap">
<link rel="stylesheet" href="/assets/site.css">
${lds}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="wrap topbar-in">
  <span>${esc(SITE.topbar || "")}</span>
  <span class="topbar-links">${SITE.phone ? `<a href="tel:${SITE.phoneHref}">${ICON.phone}${esc(SITE.phone)}</a>` : ""}<a href="mailto:${SITE.email}">${ICON.mail}<span class="hide-sm">${SITE.email}</span></a></span>
</div></div>
<header class="header" data-header>
  <div class="wrap header-in">
    <a class="logo" href="/" aria-label="${SITE.name} home"><img src="/brand/logo-h.png" alt="${SITE.name}" width="450" height="160"></a>
    <nav class="nav" aria-label="Main" data-nav>${nav}<a class="nav-login" href="https://charis-property.pplx.app/" rel="nofollow"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>Member login</a><a class="btn btn-sm nav-cta" href="/sell-your-house.html#offer">Get a cash offer</a></nav>
    <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" data-menu>${ICON.menu}</button>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="footer">
  <div class="wrap footer-grid">
    <div>
      <img class="footer-logo" src="/brand/logo-h-light.png" alt="${SITE.name}" width="450" height="160" loading="lazy">
      <p class="footer-note">${esc(SITE.footer_note || "")}</p>
    </div>
    <div>
      <h2 class="footer-h">Services</h2>
      <a href="/midterm-rentals.html">Furnished midterm rentals</a>
      <a href="/sell-your-house.html">Sell your house for cash</a>
      <a href="/investors.html">Multifamily &amp; investors</a>
      <a href="/projects.html">Renovation projects</a>
    </div>
    <div>
      <h2 class="footer-h">Learn</h2>
      <a href="/blog/">Blog</a>
      <a href="/videos.html">Videos</a>
      <a href="/about.html">About Charis</a>
      <a href="https://charis-property.pplx.app/" rel="nofollow">Member login</a>
      <a href="/contact.html">Contact</a>
    </div>
    <div>
      <h2 class="footer-h">Office</h2>
      <p class="footer-contact">${ICON.pin}<span>${SITE.street}<br>${SITE.city}, ${SITE.region} ${SITE.zip}</span></p>
      ${SITE.phone ? `<p class="footer-contact">${ICON.phone}<a href="tel:${SITE.phoneHref}">${esc(SITE.phone)}</a></p>` : ""}
      <p class="footer-contact">${ICON.mail}<a href="mailto:${SITE.email}">${SITE.email}</a></p>
    </div>
  </div>
  <div class="wrap footer-areas"><strong>Areas we serve:</strong> ${SITE.areas.join(" · ")} · ${SITE.counties.join(" · ")}</div>
  <div class="wrap footer-legal">
    <p>&copy; ${new Date().getFullYear()} ${SITE.legal}. Charis is a real estate investment and property management company. We buy property for our own portfolio and are not acting as a licensed real estate broker or agent. Nothing on this site is legal, tax, or investment advice. Investment opportunities are offered only to qualified parties through formal documents.</p>
    <p><img class="eho" src="/assets/eho.svg" alt="" width="20" height="20"> We support the Fair Housing Act and do business without regard to race, color, religion, sex, disability, familial status, or national origin. <a href="/privacy.html">Privacy</a></p>
  </div>
</footer>
${SITE.phone ? `<a class="mobile-cta" href="tel:${SITE.phoneHref}">${ICON.phone} Call ${esc(SITE.phone)}</a>` : `<a class="mobile-cta" href="/contact.html">${ICON.mail} Send us a message</a>`}
<script src="/assets/site.js" defer></script>
</body>
</html>`;
}

export function hero({ kicker, h1, lede, image, alt, ctas = [], small = false }) {
  return `<section class="phero${small ? " phero-sm" : ""}">
  ${img(image, alt, { cls: "phero-img", eager: true, sizes: "100vw" })}
  <div class="phero-shade"></div>
  <div class="wrap phero-in">
    ${kicker ? `<p class="kicker kicker-light">${esc(kicker)}</p>` : ""}
    <h1>${esc(h1)}</h1>
    ${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
    ${ctas.length ? `<div class="cta-row">${ctas.map(([t, h, cls = "btn"]) => `<a class="${cls}" href="${h}">${t}</a>`).join("")}</div>` : ""}
  </div>
</section>`;
}

export function faq(items) {
  return {
    html: `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`,
    ld: { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) },
  };
}

export function crumbs(list) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + p })),
  };
}

export function ctaBand(h, p, btn, href) {
  return `<section class="band"><div class="wrap band-in"><div><h2>${h}</h2><p>${p}</p></div><a class="btn btn-light" href="${href}">${btn}</a></div></section>`;
}
