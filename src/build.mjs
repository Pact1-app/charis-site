import fs from "node:fs";
import path from "node:path";
import { SITE, layout, hero, faq, crumbs, ctaBand, img, esc, ICON } from "./site.mjs";
import { sellerForm, guestForm, investorForm, contactForm, alertForm } from "./forms.mjs";
import { POSTS, P, GALLERY, VIDEOS, TEAM, md, mdInline } from "./content.mjs";
const steps = (list = []) => list.map((x, i) => `<li><span class="step-n">${String(i + 1).padStart(2, "0")}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join("");
const pillars = (list = []) => list.map((x) => `<div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join("");
const ticks = (list = []) => list.map((x) => `<li>${mdInline(x)}</li>`).join("");

const OUT = path.resolve("dist");
const BASE = (process.env.BASE_PATH || "").replace(/\/$/, "");
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync("public", OUT, { recursive: true });
{ // lead form recipient comes from Business info in the admin
  const js = path.join(OUT, "assets/site.js");
  const to = String(SITE.form_email || SITE.email || "").trim();
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) fs.writeFileSync(js, fs.readFileSync(js, "utf8").replaceAll("charisholdingsllc@gmail.com", to));
}
const pages = [];
function write(p, html, { sitemap = true, priority = "0.7" } = {}) {
  if (BASE) html = html.replace(/(href|src|srcset|action|content|poster)="\/(?!\/)/g, `$1="${BASE}/`).replace(/(, )\/img\//g, `$1${BASE}/img/`);
  const file = path.join(OUT, p.endsWith("/") ? p + "index.html" : p);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (sitemap) pages.push([p, priority]);
}
const fmt = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/* ---------------- Home ---------------- */
const services = (P.home.services || []).map((x) => [esc(x.title), esc(x.text), x.link || "/contact.html", x.image, x.image_alt || x.title]);
const homeBody = `
<section class="hero">
  <video class="hero-media" autoplay muted loop playsinline preload="metadata" poster="/video/hero-poster.jpg" aria-hidden="true"><source src="/video/hero.mp4" type="video/mp4"></video>
  <div class="hero-shade"></div>
  <div class="wrap hero-in">
    <p class="kicker kicker-light">${esc(P.home.hero_kicker)}</p>
    <h1>${esc(P.home.hero_title)}${P.home.hero_accent ? `<br><span class="script-accent">${esc(P.home.hero_accent)}</span>` : ""}</h1>
    <p class="lede">${esc(P.home.hero_text)}</p>
    <div class="cta-row">
      <a class="btn" href="/sell-your-house.html#offer">Get a cash offer</a>
      <a class="btn btn-ghost" href="/midterm-rentals.html#availability">Find a furnished stay</a>
    </div>
  </div>
</section>

<section class="paths">
  <div class="wrap paths-grid">
    <a class="path" href="/sell-your-house.html"><span class="path-k">Homeowners</span><strong>I need to sell a house</strong><span class="path-a">Cash offer in any condition ${ICON.arrow}</span></a>
    <a class="path" href="/midterm-rentals.html"><span class="path-k">Guests</span><strong>I need a furnished place</strong><span class="path-a">30+ day stays, utilities included ${ICON.arrow}</span></a>
    <a class="path" href="/investors.html"><span class="path-k">Owners &amp; investors</span><strong>I have a building or capital</strong><span class="path-a">Multifamily, lending, partnerships ${ICON.arrow}</span></a>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div>
      <p class="kicker">Who we are</p>
      <h2>${esc(P.home.about_heading)}</h2>
      ${md(P.home.about_text)}
      <a class="text-link" href="/about.html">Meet Charis ${ICON.arrow}</a>
    </div>
    <figure class="split-media">${img("renovation", "Organized renovation site with new framing and drywall")}</figure>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head"><p class="kicker">What we do</p><h2>Four ways we work with the Dayton community</h2></div>
    <div class="svc-grid">
      ${services.map(([t, d, h, im, alt]) => `<a class="svc" href="${h}"><div class="svc-img">${img(im, alt, { sizes: "(max-width: 760px) 100vw, 25vw" })}</div><div class="svc-body"><h3>${t}</h3><p>${d}</p><span class="text-link">Learn more ${ICON.arrow}</span></div></a>`).join("")}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><p class="kicker">Selling a house?</p><h2>A simple process, start to finish</h2></div>
    <ol class="steps">
      ${steps(P.home.steps)}
    </ol>
    <div class="center"><a class="btn" href="/sell-your-house.html#offer">Start my cash offer</a></div>
  </div>
</section>

<section class="fullbleed">${img("street", "Tree-lined historic Dayton residential street", { sizes: "100vw" })}<div class="fullbleed-cap wrap"><p>${esc(P.home.banner_text)}</p></div></section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><p class="kicker">Our standards</p><h2>Why owners, guests, and partners choose Charis</h2></div>
    <div class="pillars">
      ${pillars(P.home.standards)}
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head row"><div><p class="kicker">From the blog</p><h2>Guides for sellers, guests, and investors</h2></div><a class="text-link" href="/blog/">All articles ${ICON.arrow}</a></div>
    <div class="post-grid">${POSTS.slice(0, 3).map(postCard).join("")}</div>
  </div>
</section>

<section class="section">
  <div class="wrap alert-box">
    <div><p class="kicker">Off-market deal list</p><h2>Hear about properties before they hit the market</h2><p>Investors, landlords, and buyers: join our email list for off-market houses and multifamily opportunities in Montgomery and Greene Counties.</p></div>
    ${alertForm()}
  </div>
</section>
${ctaBand("Ready to talk?", "Send a request any time. We read every submission.", "Contact Charis", "/contact.html")}
`;
write("/", layout({ path: "/", title: P.home.seo_title, description: P.home.seo_description, body: homeBody, active: "/" }), { priority: "1.0" });

function postCard(p) {
  return `<a class="post" href="/blog/${p.slug}.html"><div class="post-img">${img(p.image, p.alt, { sizes: "(max-width: 760px) 100vw, 33vw" })}</div><div class="post-body"><p class="meta">${p.category} &middot; ${p.minutes} min read</p><h3>${p.title}</h3><p>${p.description}</p></div></a>`;
}

/* ---------------- Midterm rentals ---------------- */
const mtrFaq = faq((P.midterm.faqs || []).map((f) => [esc(f.question), esc(f.answer)]));
const mtrBody = `
${hero({ kicker: P.midterm.hero_kicker, h1: P.midterm.hero_title, lede: P.midterm.hero_text, image: P.midterm.hero_image, alt: P.midterm.hero_image_alt, ctas: [["Check availability", "#availability"]] })}
<section class="section">
  <div class="wrap">
    <div class="section-head"><p class="kicker">Built for working professionals</p><h2>Everything you need, nothing to buy</h2></div>
    <div class="amen">
      ${pillars(P.midterm.amenities, "")}
    </div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap gallery-3">
    <figure class="g-tall">${img("mtr-desk", "Work desk with lamp and plant by a window", { w: 1024, h: 1536, sizes: "(max-width: 760px) 100vw, 33vw" })}</figure>
    <figure>${img("mtr-bedroom", "Furnished bedroom with white linens and sage throw", { sizes: "(max-width: 760px) 100vw, 33vw" })}</figure>
    <figure>${img("kitchen", "Fully equipped kitchen in a furnished rental", { sizes: "(max-width: 760px) 100vw, 33vw" })}</figure>
    <figure>${img("bath", "Clean renovated bathroom with tiled shower", { sizes: "(max-width: 760px) 100vw, 33vw" })}</figure>
    <figure>${img("mtr-living", "Living room with green sofa and dining nook", { sizes: "(max-width: 760px) 100vw, 33vw" })}</figure>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div>
      <p class="kicker">Who we host</p>
      <h2>Close to where you work</h2>
      <p>${esc(P.midterm.who_text)}</p>
      <ul class="ticks">
        ${ticks(P.midterm.who_we_host)}
      </ul>
      <p class="small">Areas: ${SITE.areas.slice(0, 9).join(", ")}.</p>
    </div>
    <div id="availability" class="form-anchor">${guestForm()}</div>
  </div>
</section>
<section class="section section-alt"><div class="wrap narrow"><div class="section-head"><p class="kicker">Questions</p><h2>Midterm rental FAQ</h2></div>${mtrFaq.html}</div></section>
${ctaBand("Booking for a team or a policyholder?", "We work directly with staffing agencies, relocation firms, and insurance adjusters.", "Contact our team", "/contact.html")}`;
write("/midterm-rentals.html", layout({ path: "/midterm-rentals.html", title: P.midterm.seo_title, description: P.midterm.seo_description, body: mtrBody, active: "/midterm-rentals.html", ogImage: "/img/mtr-living.webp", ld: [mtrFaq.ld, crumbs([["Home", "/"], ["Midterm Rentals", "/midterm-rentals.html"]])] }), { priority: "0.9" });

/* ---------------- Sell ---------------- */
const sellFaq = faq((P.sell.faqs || []).map((f) => [esc(f.question), esc(f.answer)]));
const sellBody = `
${hero({ kicker: P.sell.hero_kicker, h1: P.sell.hero_title, lede: P.sell.hero_text, image: P.sell.hero_image, alt: P.sell.hero_image_alt, ctas: [["Get my cash offer", "#offer"]] })}
<section class="section">
  <div class="wrap split split-form">
    <div>
      <p class="kicker">Why sell to Charis</p>
      <h2>Honest numbers from a real contractor</h2>
      <p>${esc(P.sell.intro)}</p>
      <div class="compare">
        <div class="compare-col"><h3>Selling to Charis</h3><ul class="ticks"><li>No repairs or cleaning</li><li>No commissions or fees</li><li>No showings or open houses</li><li>Close in weeks or on your date</li><li>Leave unwanted items behind</li></ul></div>
        <div class="compare-col muted"><h3>Traditional listing</h3><ul class="dashes"><li>Repairs and prep before listing</li><li>Agent commissions</li><li>Showings and open houses</li><li>Buyer financing can fall through</li><li>Inspection re-negotiation</li></ul></div>
      </div>
      <h3 class="mt">Situations we help with</h3>
      <p class="chips">${(P.sell.situations || []).map((c) => `<span>${esc(c)}</span>`).join("")}</p>
    </div>
    <div id="offer" class="form-anchor sticky-form">${sellerForm()}</div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <div class="section-head"><p class="kicker">How it works</p><h2>Four steps to a sold house</h2></div>
    <ol class="steps">
      ${steps(P.sell.steps)}
    </ol>
  </div>
</section>
<section class="section"><div class="wrap narrow"><div class="section-head"><p class="kicker">Questions</p><h2>Selling your house: FAQ</h2></div>${sellFaq.html}</div></section>
<section class="section section-alt"><div class="wrap"><div class="section-head"><p class="kicker">Neighborhoods</p><h2>We buy houses throughout the Miami Valley</h2></div><p class="chips">${SITE.areas.map((a) => `<span>We buy houses in ${a}</span>`).join("")}${SITE.counties.map((a) => `<span>${a}</span>`).join("")}</p></div></section>
${ctaBand("Not sure whether to sell or list?", "Read our side-by-side comparison of cash offers and agent listings.", "Read the guide", "/blog/cash-offer-vs-listing-with-agent.html")}`;
write("/sell-your-house.html", layout({ path: "/sell-your-house.html", title: P.sell.seo_title, description: P.sell.seo_description, body: sellBody, active: "/sell-your-house.html", ogImage: "/img/porch.webp", ld: [sellFaq.ld, crumbs([["Home", "/"], ["Sell Your House", "/sell-your-house.html"]])] }), { priority: "0.9" });

/* ---------------- Investors ---------------- */
const invBody = `
${hero({ kicker: P.investors.hero_kicker, h1: P.investors.hero_title, lede: P.investors.hero_text, image: P.investors.hero_image, alt: P.investors.hero_image_alt, ctas: [["Talk with acquisitions", "#connect"]] })}
<section class="section">
  <div class="wrap">
    <div class="section-head"><p class="kicker">Ways to work with us</p><h2>Built for owners, lenders, and deal partners</h2></div>
    <div class="cards-3">
      ${(P.investors.ways || []).map((c) => `<div class="card"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join("")}
    </div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap split">
    <figure class="split-media">${img("renovation", "Renovation in progress with new framing")}</figure>
    <div>
      <p class="kicker">Our edge</p>
      <h2>Underwriting with a general contractor's precision</h2>
      <p>Renovation budgets make or break investment returns. Because our leadership runs a working general contracting company, every acquisition is underwritten with line-item construction costs, and every renovation is managed by people who build for a living.</p>
      <ul class="ticks">
        <li>Real rent comps, not pro forma guesses</li>
        <li>Conservative expense and tax assumptions</li>
        <li>Contractor-priced capital plans for roofs, systems, and interiors</li>
        <li>Debt matched to the business plan</li>
        <li>Long-term hold mindset</li>
      </ul>
      <a class="text-link" href="/blog/how-we-evaluate-small-multifamily-dayton.html">How we evaluate multifamily ${ICON.arrow}</a>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap split split-form">
    <div>
      <p class="kicker">Buy box</p>
      <h2>What we are looking for</h2>
      <dl class="buybox">
        ${(P.investors.buy_box || []).map((b) => `<div><dt>${esc(b.label)}</dt><dd>${esc(b.value)}</dd></div>`).join("")}
      </dl>
      <p class="small">Investment opportunities are offered only to qualified parties through formal offering or loan documents. Nothing on this website is an offer to sell or a solicitation to buy any security.</p>
    </div>
    <div id="connect" class="form-anchor">${investorForm()}</div>
  </div>
</section>
${ctaBand("Want first look at off-market deals?", "Join our deal list for houses and small multifamily before they go public.", "Join the list", "/#deal-list")}`;
write("/investors.html", layout({ path: "/investors.html", title: P.investors.seo_title, description: P.investors.seo_description, body: invBody, active: "/investors.html", ogImage: "/img/multifamily.webp", ld: [crumbs([["Home", "/"], ["Investors", "/investors.html"]])] }), { priority: "0.8" });

/* ---------------- Projects ---------------- */
const gallery = (GALLERY.items || []).filter((g) => g.image).map((g) => [g.image, g.title || "", g.caption || "", g.category || "Renovation"]);
const projBody = `
${hero({ kicker: P.projects.hero_kicker, h1: P.projects.hero_title, lede: P.projects.hero_text, image: P.projects.hero_image, alt: P.projects.hero_image_alt, small: true })}
<section class="section">
  <div class="wrap">
    <div class="filters" role="group" aria-label="Filter projects">${["All", "Renovation", "Midterm Rental", "Multifamily"].map((c, i) => `<button type="button" class="chip-btn${i === 0 ? " on" : ""}" data-filter="${c}">${c}</button>`).join("")}</div>
    <div class="masonry" data-gallery>
      ${gallery.map(([im, t, d, c]) => `<figure class="m-item" data-cat="${esc(c)}"><button type="button" class="m-open" data-full="${im}" data-cap="${esc(t + ": " + d)}" aria-label="Enlarge ${esc(t)}">${img(im, t + ", " + d, { sizes: "(max-width: 760px) 100vw, 33vw" })}</button><figcaption><span class="meta">${esc(c)}</span><strong>${esc(t)}</strong><span>${esc(d)}</span></figcaption></figure>`).join("")}
    </div>
    <p class="small center">${esc(GALLERY.note || "")}</p>
  </div>
</section>
<dialog class="lightbox" data-lightbox><button type="button" class="lb-close" aria-label="Close" data-lb-close>&times;</button><img alt=""><p></p></dialog>
${ctaBand("Have a house that needs this kind of work?", "We buy properties in any condition and handle the renovation ourselves.", "Get a cash offer", "/sell-your-house.html#offer")}`;
write("/projects.html", layout({ path: "/projects.html", title: P.projects.seo_title, description: P.projects.seo_description, body: projBody, active: "/projects.html", ogImage: "/img/kitchen.webp", ld: [crumbs([["Home", "/"], ["Projects", "/projects.html"]])] }));

/* ---------------- Videos ---------------- */
const videos = (VIDEOS.items || []);
const vidLd = videos.filter((v) => v.video).map((v) => ({ "@context": "https://schema.org", "@type": "VideoObject", name: v.title, description: v.description || v.title, thumbnailUrl: SITE.url + (v.poster || "/video/hero-poster.jpg"), contentUrl: SITE.url + v.video, uploadDate: "2026-12-04", ...(v.duration ? { duration: "PT" + (+v.duration.split(":")[0] ? v.duration.split(":")[0] + "M" : "") + +v.duration.split(":")[1] + "S" } : {}) }));
const vidBody = `
${hero({ kicker: P.videos.hero_kicker, h1: P.videos.hero_title, lede: P.videos.hero_text, image: P.videos.hero_image, alt: P.videos.hero_image_alt, small: true })}
<section class="section">
  <div class="wrap video-grid">
    ${videos.map((v, i) => `<article class="video${i === 0 ? " video-lg" : ""}">${v.youtube ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${esc((v.youtube.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || [, v.youtube])[1])}" title="${esc(v.title)}" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>` : `<video controls preload="none" playsinline${v.poster ? ` poster="${v.poster}"` : ""}><source src="${v.video}" type="video/mp4"></video>`}<h2>${esc(v.title)}</h2><p>${esc(v.description || "")}</p></article>`).join("")}
  </div>
</section>
<section class="section section-alt"><div class="wrap narrow center"><h2>Want a live video walkthrough?</h2><p>Out of town and considering a furnished stay, or selling a house remotely? We can do a live video tour at a time that works for you.</p><a class="btn" href="/contact.html">Schedule a video call</a></div></section>`;
write("/videos.html", layout({ path: "/videos.html", title: P.videos.seo_title, description: P.videos.seo_description, body: vidBody, active: "/videos.html", ld: [...vidLd, crumbs([["Home", "/"], ["Videos", "/videos.html"]])] }));

/* ---------------- Blog ---------------- */
const blogBody = `
<section class="page-head"><div class="wrap"><p class="kicker">The Charis blog</p><h1>${esc(P.blog.heading)}</h1><p class="lede-dark">${esc(P.blog.intro)}</p></div></section>
<section class="section pt0">
  <div class="wrap">
    <a class="feature-post" href="/blog/${POSTS[0].slug}.html"><div class="post-img">${img(POSTS[0].image, POSTS[0].alt, { sizes: "(max-width: 760px) 100vw, 60vw" })}</div><div class="post-body"><p class="meta">${POSTS[0].category} &middot; ${fmt(POSTS[0].date)}</p><h2>${POSTS[0].title}</h2><p>${POSTS[0].description}</p><span class="text-link">Read the guide ${ICON.arrow}</span></div></a>
    <div class="post-grid">${POSTS.slice(1).map(postCard).join("")}</div>
  </div>
</section>`;
write("/blog/", layout({ path: "/blog/", title: P.blog.seo_title, description: P.blog.seo_description, body: blogBody, active: "/blog/", ld: [{ "@context": "https://schema.org", "@type": "Blog", name: "The Charis Blog", url: SITE.url + "/blog/" }] }), { priority: "0.8" });

for (const p of POSTS) {
  const related = POSTS.filter((x) => x.slug !== p.slug).sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 3);
  const cta = p.category === "Midterm Rentals" ? ["Need a furnished place?", "Check availability", "/midterm-rentals.html#availability"] : p.category === "Investing" ? ["Have a building or capital?", "Talk with acquisitions", "/investors.html#connect"] : ["Thinking about selling?", "Get a cash offer", "/sell-your-house.html#offer"];
  const body = `
<article class="article">
  <header class="wrap narrow article-head">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blog</a> / <span>${p.category}</span></nav>
    <p class="meta">${p.category} &middot; ${fmt(p.date)} &middot; ${p.minutes} min read</p>
    <h1>${p.title}</h1>
    <p class="lede-dark">${p.description}</p>
  </header>
  <figure class="wrap article-hero">${img(p.image, p.alt, { eager: true, sizes: "(max-width: 1100px) 100vw, 1100px" })}</figure>
  <div class="wrap article-grid">
    <div class="prose">${p.body}</div>
    <aside class="article-side"><div class="side-card"><h2>${cta[0]}</h2><p>Talk with a local team. Send us a message and we will reply soon.</p><a class="btn btn-block" href="${cta[2]}">${cta[1]}</a></div></aside>
  </div>
</article>
<section class="section section-alt"><div class="wrap"><div class="section-head"><h2>Keep reading</h2></div><div class="post-grid">${related.map(postCard).join("")}</div></div></section>`;
  write(`/blog/${p.slug}.html`, layout({ path: `/blog/${p.slug}.html`, title: `${p.title} | Charis`, description: p.description, body, active: "/blog/", ogImage: p.image, ld: [{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, image: SITE.url + p.image, datePublished: p.date, dateModified: p.date, author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: SITE.url + "/brand/logo-stack.png" } }, mainEntityOfPage: SITE.url + `/blog/${p.slug}.html` }, crumbs([["Home", "/"], ["Blog", "/blog/"], [p.short, `/blog/${p.slug}.html`]])] }), { priority: "0.6" });
}

/* ---------------- About ---------------- */
const aboutBody = `
${hero({ kicker: P.about.hero_kicker, h1: P.about.hero_title, lede: P.about.hero_text, image: P.about.hero_image, alt: P.about.hero_image_alt, small: true })}
<section class="section">
  <div class="wrap split">
    <div>
      <p class="kicker">Our story</p>
      <h2>Built by people who build</h2>
      ${md(P.about.story)}
    </div>
    <figure class="split-media">${img("keys", "House keys on a kitchen counter")}</figure>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <div class="section-head"><p class="kicker">What we value</p><h2>How we do business</h2></div>
    <div class="pillars">
      ${pillars(P.about.values)}
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap team">
    ${(TEAM.members || []).map((t) => `<div class="team-card"><img src="${t.photo || "/brand/logo-stack.png"}" alt="${esc(t.name)}" width="500" height="708" loading="lazy"><div><h3>${esc(t.name)}</h3><p class="meta">${esc(t.role || "")}</p><p>${esc(t.bio || "")}</p>${t.email ? `<p><a href="mailto:${esc(t.email)}">Email</a></p>` : ""}</div></div>`).join("")}
  </div>
</section>
${ctaBand("Let's talk about your property", "Selling, renting, or investing, we would be glad to help.", "Contact us", "/contact.html")}`;
write("/about.html", layout({ path: "/about.html", title: P.about.seo_title, description: P.about.seo_description, body: aboutBody, active: "/about.html", ld: [crumbs([["Home", "/"], ["About", "/about.html"]])] }));

/* ---------------- Contact ---------------- */
const contactBody = `
<section class="page-head"><div class="wrap"><p class="kicker">Contact</p><h1>Talk with the Charis team</h1><p class="lede-dark">${esc(P.contact.intro)}</p></div></section>
<section class="section pt0">
  <div class="wrap split split-form">
    <div class="contact-list">
      ${SITE.phone ? `<a class="contact-item" href="tel:${SITE.phoneHref}">${ICON.phone}<span><strong>Call or text</strong>${esc(SITE.phone)}</span></a>` : ""}
      <a class="contact-item" href="mailto:${SITE.email}">${ICON.mail}<span><strong>Email</strong>${SITE.email}</span></a>
      <div class="contact-item">${ICON.pin}<span><strong>Office</strong>${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.zip}</span></div>
      <iframe class="map" title="Map to Charis office" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(`${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.zip}`)}&output=embed"></iframe>
    </div>
    <div>${contactForm()}</div>
  </div>
</section>`;
write("/contact.html", layout({ path: "/contact.html", title: P.contact.seo_title, description: P.contact.seo_description, body: contactBody, active: "/contact.html", ld: [crumbs([["Home", "/"], ["Contact", "/contact.html"]])] }));

/* ---------------- Privacy, thanks, 404 ---------------- */
write("/privacy.html", layout({ path: "/privacy.html", title: "Privacy Policy | Charis Property Solutions", description: "How Charis Property Solutions collects and uses information submitted through this website.", body: `<section class="page-head"><div class="wrap narrow"><h1>Privacy policy</h1><p class="meta">Last updated ${fmt("2026-12-04")}</p></div></section><section class="section pt0"><div class="wrap narrow prose">
<p>${SITE.legal} ("Charis") operates this website. This policy explains what we collect and how we use it.</p>
<h2>Information we collect</h2><p>When you submit a form, we collect the details you provide, such as your name, phone number, email, property address, and message. We do not sell your personal information.</p>
<h2>How we use it</h2><p>We use your information to respond to your request, prepare offers, match you with housing, and send updates you asked for. If you agreed to be contacted, we may call, text, or email you. You can opt out at any time by replying STOP to texts or asking us by email.</p>
<h2>Service providers</h2><p>Form submissions are delivered to our business email through a third-party form delivery service. Our site is hosted by a third-party provider that may log basic technical data such as IP address and browser type.</p>
<h2>Contact</h2><p>Questions about privacy: <a href="mailto:${SITE.email}">${SITE.email}</a>.</p></div></section>` }), { priority: "0.2" });
write("/404.html", layout({ path: "/404.html", noindex: true, title: "Page not found | Charis", description: "Page not found.", body: `<section class="page-head"><div class="wrap narrow center"><h1>We couldn't find that page</h1><p class="lede-dark">Try one of these instead.</p><div class="cta-row center-row"><a class="btn" href="/">Home</a><a class="btn btn-outline" href="/sell-your-house.html">Sell your house</a><a class="btn btn-outline" href="/midterm-rentals.html">Furnished rentals</a></div></div></section>` }), { sitemap: false });

/* ---------------- SEO files ---------------- */
const today = "2026-12-04";
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([p, pr]) => `  <url><loc>${SITE.url}${p}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /members/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
if (process.env.CNAME) fs.writeFileSync(path.join(OUT, "CNAME"), process.env.CNAME + "\n");
console.log("built", pages.length, "pages ->", OUT, "base:", BASE || "/", "url:", SITE.url);
