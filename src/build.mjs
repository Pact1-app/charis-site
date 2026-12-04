import fs from "node:fs";
import path from "node:path";
import { SITE, layout, hero, faq, crumbs, ctaBand, img, esc, ICON } from "./site.mjs";
import { sellerForm, guestForm, investorForm, contactForm, alertForm } from "./forms.mjs";
import { POSTS } from "./blog.mjs";

const OUT = path.resolve("dist");
const BASE = (process.env.BASE_PATH || "").replace(/\/$/, "");
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync("public", OUT, { recursive: true });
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
const services = [
  ["Furnished midterm rentals", "Move-in-ready homes for 30+ day stays. Built for travel nurses, Wright-Patt personnel, relocations, and insurance housing.", "/midterm-rentals.html", "mtr-bedroom", "Furnished bedroom with a work desk by the window"],
  ["Sell your house for cash", "Any condition, any situation. No repairs, no commissions, no showings, and a closing date you choose.", "/sell-your-house.html", "exterior-flip", "Renovated ranch home with new siding and roof"],
  ["Renovation and resale", "We buy tired houses and bring them back with contractor-grade work, adding quality homes to Dayton neighborhoods.", "/projects.html", "kitchen", "Renovated white shaker kitchen with island"],
  ["Multifamily and investors", "We buy and hold 2 to 20 unit buildings and work with private lenders and partners on select projects.", "/investors.html", "multifamily", "Brick fourplex apartment building"],
];
const homeBody = `
<section class="hero">
  <video class="hero-media" autoplay muted loop playsinline preload="metadata" poster="/video/hero-poster.jpg" aria-hidden="true"><source src="/video/hero.mp4" type="video/mp4"></video>
  <div class="hero-shade"></div>
  <div class="wrap hero-in">
    <p class="kicker kicker-light">Dayton &middot; Montgomery &amp; Greene Counties</p>
    <h1>Homes made ready.<br><span class="script-accent">Deals made simple.</span></h1>
    <p class="lede">Charis Property Solutions provides furnished midterm rentals, buys houses directly from owners, renovates with general-contractor precision, and owns multifamily housing across the Dayton region.</p>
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
      <h2>A local company with a contractor's eye for property.</h2>
      <p>Charis is owned and operated in the Dayton area. Our leadership runs a working general contracting business, so we price repairs from real line-item costs, manage our own renovations, and maintain our homes to a standard we would live in ourselves.</p>
      <p>That background shapes everything we do: fair, explainable offers for sellers, well-built furnished homes for guests, and disciplined underwriting for partners.</p>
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
      <li><span class="step-n">01</span><h3>Tell us about the property</h3><p>Fill out the short form or call. It takes about two minutes.</p></li>
      <li><span class="step-n">02</span><h3>Quick walkthrough</h3><p>We visit at a time that works for you, or review photos if you are out of town.</p></li>
      <li><span class="step-n">03</span><h3>Clear written offer</h3><p>We show you the repair estimate and the math behind the number. No pressure.</p></li>
      <li><span class="step-n">04</span><h3>Close on your date</h3><p>A licensed local title company handles closing. You get paid at the table.</p></li>
    </ol>
    <div class="center"><a class="btn" href="/sell-your-house.html#offer">Start my cash offer</a></div>
  </div>
</section>

<section class="fullbleed">${img("street", "Tree-lined historic Dayton residential street", { sizes: "100vw" })}<div class="fullbleed-cap wrap"><p>Rooted in the Miami Valley. Investing in its neighborhoods for the long term.</p></div></section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><p class="kicker">Our standards</p><h2>Why owners, guests, and partners choose Charis</h2></div>
    <div class="pillars">
      <div><h3>Contractor-grade estimates</h3><p>Repair costs come from real construction pricing, so offers are accurate and do not get cut at the last minute.</p></div>
      <div><h3>Local and accountable</h3><p>Our office is in Centerville. You talk to the people who make decisions and maintain the homes.</p></div>
      <div><h3>Transparent paperwork</h3><p>Plain-language contracts, licensed title companies, and written leases for every stay.</p></div>
      <div><h3>Fair housing, always</h3><p>We apply the same criteria to every applicant and every seller, without exception.</p></div>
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
${ctaBand("Ready to talk?", "Call or text " + SITE.phone + ", or send a request any time. We read every submission.", "Contact Charis", "/contact.html")}
`;
write("/", layout({ path: "/", title: "Charis Property Solutions | Dayton Midterm Rentals, Cash Home Buyers & Multifamily", description: "Charis Property Solutions buys houses for cash, offers furnished 30+ day midterm rentals, and invests in multifamily across Dayton, Montgomery and Greene Counties, Ohio.", body: homeBody, active: "/" }), { priority: "1.0" });

function postCard(p) {
  return `<a class="post" href="/blog/${p.slug}.html"><div class="post-img">${img(p.image, p.alt, { sizes: "(max-width: 760px) 100vw, 33vw" })}</div><div class="post-body"><p class="meta">${p.category} &middot; ${p.minutes} min read</p><h3>${p.title}</h3><p>${p.description}</p></div></a>`;
}

/* ---------------- Midterm rentals ---------------- */
const mtrFaq = faq([
  ["What is a midterm rental?", "A furnished home rented for about one to six months, usually 30 nights or more. It is longer than a hotel stay and shorter than a standard 12-month lease."],
  ["What is the minimum stay?", "Our standard minimum is 30 nights. Ask us about shorter gaps between assignments; we will help if the calendar allows."],
  ["Are utilities included?", "Yes. Electric, gas, water, trash, and Wi-Fi are included in one monthly price unless a listing says otherwise."],
  ["Can my employer or insurance company pay?", "Yes. We can invoice agencies, employers, and insurance carriers directly for housing."],
  ["Do you allow pets?", "Some homes are pet friendly. Tell us about your pet in the request form and we will match you with a home that fits."],
  ["Do I sign a lease?", "Yes. Every stay uses a written lease with clear terms, deposit, and move-out expectations."],
  ["Can I extend my stay?", "Usually. If your contract is extended, let us know as early as possible and we will hold the home when we can."],
]);
const mtrBody = `
${hero({ kicker: "Furnished midterm rentals", h1: "Furnished 30+ day homes in the Dayton area", lede: "Move-in-ready homes for travel nurses, military and defense professionals, relocating families, and insurance housing. Utilities, Wi-Fi, and a real workspace included.", image: "mtr-living", alt: "Furnished living room in a Charis midterm rental", ctas: [["Check availability", "#availability"], ["Call " + SITE.phone, "tel:" + SITE.phoneHref, "btn btn-ghost"]] })}
<section class="section">
  <div class="wrap">
    <div class="section-head"><p class="kicker">Built for working professionals</p><h2>Everything you need, nothing to buy</h2></div>
    <div class="amen">
      ${[["Fully equipped kitchen", "Cookware, dishes, coffee maker, and basics so you can cook from day one."], ["Hotel-quality beds", "Fresh linens, towels, and blackout curtains for night-shift sleep."], ["Fast Wi-Fi and a desk", "A real workspace for charting, remote work, or classes."], ["Utilities included", "One predictable monthly price covers electric, gas, water, trash, and internet."], ["Laundry", "In-unit or on-site washer and dryer."], ["Self check-in", "Keyless entry for late-night arrivals after a long drive."], ["Parking", "Off-street or easy street parking at every home."], ["Local support", "A Dayton-based team that answers the phone and fixes things fast."]].map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}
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
      <p>Our homes are chosen for short commutes to the region's major hospital campuses, Wright-Patterson Air Force Base, universities, and employers across Montgomery and Greene Counties.</p>
      <ul class="ticks">
        <li><strong>Travel nurses and healthcare staff</strong> on 8 to 26 week contracts</li>
        <li><strong>Military and defense contractors</strong> on temporary duty or PCS transitions near Wright-Patt</li>
        <li><strong>Corporate relocations</strong> who need a base while house hunting</li>
        <li><strong>Insurance and displaced families</strong> during repairs after a fire, flood, or storm</li>
        <li><strong>Families between homes</strong> waiting on a closing or a build</li>
      </ul>
      <p class="small">Areas: ${SITE.areas.slice(0, 9).join(", ")}.</p>
    </div>
    <div id="availability" class="form-anchor">${guestForm()}</div>
  </div>
</section>
<section class="section section-alt"><div class="wrap narrow"><div class="section-head"><p class="kicker">Questions</p><h2>Midterm rental FAQ</h2></div>${mtrFaq.html}</div></section>
${ctaBand("Booking for a team or a policyholder?", "We work directly with staffing agencies, relocation firms, and insurance adjusters.", "Contact our team", "/contact.html")}`;
write("/midterm-rentals.html", layout({ path: "/midterm-rentals.html", title: "Furnished Midterm Rentals in Dayton, OH | 30+ Day Stays | Charis", description: "Furnished 30+ day rentals in Dayton, Kettering, Beavercreek and Centerville for travel nurses, Wright-Patterson personnel, relocations and insurance housing.", body: mtrBody, active: "/midterm-rentals.html", ogImage: "/img/mtr-living.webp", ld: [mtrFaq.ld, crumbs([["Home", "/"], ["Midterm Rentals", "/midterm-rentals.html"]])] }), { priority: "0.9" });

/* ---------------- Sell ---------------- */
const sellFaq = faq([
  ["Do you buy houses in any condition?", "Yes. Outdated, damaged, vacant, occupied, full of belongings, or with code issues. You do not need to clean or repair anything."],
  ["Are there any fees or commissions?", "No. We do not charge commissions or fees, and in most cases we pay the standard closing costs."],
  ["How fast can you close?", "As quickly as the title company can clear title, often within a few weeks. We can also close later if you need time to move."],
  ["How do you calculate your offer?", "We start with what the home would sell for after renovation, subtract the real repair cost from our contractor-grade estimate, and subtract the costs of buying, holding, and reselling. We show you the numbers."],
  ["Is there any obligation?", "None. If our offer does not work for you, you are free to walk away. We will even tell you if listing with an agent would likely net you more."],
  ["Can you buy a house in probate or with tenants?", "Yes. We work with executors and probate timelines, and we can buy homes with tenants in place."],
  ["What areas do you buy in?", "Dayton and all of Montgomery and Greene Counties, including Kettering, Centerville, Beavercreek, Fairborn, Xenia, Huber Heights, Miamisburg, and Trotwood."],
]);
const sellBody = `
${hero({ kicker: "We buy houses in Dayton", h1: "Sell your house as-is, on your timeline", lede: "A fair cash offer for houses in any condition across Montgomery and Greene Counties. No repairs, no commissions, no showings.", image: "porch", alt: "Craftsman porch of a Dayton-area home", ctas: [["Get my cash offer", "#offer"], ["Call " + SITE.phone, "tel:" + SITE.phoneHref, "btn btn-ghost"]] })}
<section class="section">
  <div class="wrap split split-form">
    <div>
      <p class="kicker">Why sell to Charis</p>
      <h2>Honest numbers from a real contractor</h2>
      <p>Most cash buyers guess at repair costs and pad their numbers to protect themselves. Our team runs an active general contracting business, so we price your repairs from real line-item costs. That makes our offers clearer and more dependable.</p>
      <div class="compare">
        <div class="compare-col"><h3>Selling to Charis</h3><ul class="ticks"><li>No repairs or cleaning</li><li>No commissions or fees</li><li>No showings or open houses</li><li>Close in weeks or on your date</li><li>Leave unwanted items behind</li></ul></div>
        <div class="compare-col muted"><h3>Traditional listing</h3><ul class="dashes"><li>Repairs and prep before listing</li><li>Agent commissions</li><li>Showings and open houses</li><li>Buyer financing can fall through</li><li>Inspection re-negotiation</li></ul></div>
      </div>
      <h3 class="mt">Situations we help with</h3>
      <p class="chips">${["Inherited property", "Probate", "Tired landlord", "Problem tenants", "Behind on payments", "Divorce", "Relocation", "Fire or water damage", "Code violations", "Major repairs", "Vacant house", "Downsizing"].map((c) => `<span>${c}</span>`).join("")}</p>
    </div>
    <div id="offer" class="form-anchor sticky-form">${sellerForm()}</div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <div class="section-head"><p class="kicker">How it works</p><h2>Four steps to a sold house</h2></div>
    <ol class="steps">
      <li><span class="step-n">01</span><h3>Request an offer</h3><p>Share the address and a few details online or by phone.</p></li>
      <li><span class="step-n">02</span><h3>Walkthrough</h3><p>A short visit, or photos and a video call if you are out of town.</p></li>
      <li><span class="step-n">03</span><h3>Written offer</h3><p>A clear number with the repair estimate behind it.</p></li>
      <li><span class="step-n">04</span><h3>Closing</h3><p>A licensed local title company closes and pays you.</p></li>
    </ol>
  </div>
</section>
<section class="section"><div class="wrap narrow"><div class="section-head"><p class="kicker">Questions</p><h2>Selling your house: FAQ</h2></div>${sellFaq.html}</div></section>
<section class="section section-alt"><div class="wrap"><div class="section-head"><p class="kicker">Neighborhoods</p><h2>We buy houses throughout the Miami Valley</h2></div><p class="chips">${SITE.areas.map((a) => `<span>We buy houses in ${a}</span>`).join("")}${SITE.counties.map((a) => `<span>${a}</span>`).join("")}</p></div></section>
${ctaBand("Not sure whether to sell or list?", "Read our side-by-side comparison of cash offers and agent listings.", "Read the guide", "/blog/cash-offer-vs-listing-with-agent.html")}`;
write("/sell-your-house.html", layout({ path: "/sell-your-house.html", title: "We Buy Houses in Dayton, OH for Cash | Sell As-Is | Charis", description: "Sell your Dayton-area house as-is for cash. No repairs, commissions or showings. Charis buys homes in any condition across Montgomery and Greene Counties.", body: sellBody, active: "/sell-your-house.html", ogImage: "/img/porch.webp", ld: [sellFaq.ld, crumbs([["Home", "/"], ["Sell Your House", "/sell-your-house.html"]])] }), { priority: "0.9" });

/* ---------------- Investors ---------------- */
const invBody = `
${hero({ kicker: "Multifamily & investors", h1: "Long-term owners of Dayton-area multifamily", lede: "We buy, renovate, and hold 2 to 20 unit properties, and we work with private lenders and partners on select projects.", image: "multifamily", alt: "Brick fourplex owned and managed long term", ctas: [["Talk with acquisitions", "#connect"]] })}
<section class="section">
  <div class="wrap">
    <div class="section-head"><p class="kicker">Ways to work with us</p><h2>Built for owners, lenders, and deal partners</h2></div>
    <div class="cards-3">
      <div class="card"><h3>Sell us your building</h3><p>Duplexes through 20-unit buildings in Montgomery and Greene Counties, in any condition and at any occupancy. Simple process, confidential conversations, and flexible closing terms.</p></div>
      <div class="card"><h3>Private lending</h3><p>Lend on specific renovation projects secured by real estate. Each opportunity is presented with a full scope, budget, and timeline through formal loan documents.</p></div>
      <div class="card"><h3>Partners and wholesalers</h3><p>Bring us off-market houses and small multifamily deals. We respond quickly, close reliably, and value repeat relationships.</p></div>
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
        <div><dt>Markets</dt><dd>Montgomery and Greene Counties, Ohio</dd></div>
        <div><dt>Property types</dt><dd>Single-family, 2 to 4 units, and 5 to 20 unit buildings</dd></div>
        <div><dt>Condition</dt><dd>Turnkey to full gut renovation</dd></div>
        <div><dt>Occupancy</dt><dd>Vacant, partially occupied, or stabilized</dd></div>
        <div><dt>Close</dt><dd>Cash or creative terms; flexible timelines</dd></div>
      </dl>
      <p class="small">Investment opportunities are offered only to qualified parties through formal offering or loan documents. Nothing on this website is an offer to sell or a solicitation to buy any security.</p>
    </div>
    <div id="connect" class="form-anchor">${investorForm()}</div>
  </div>
</section>
${ctaBand("Want first look at off-market deals?", "Join our deal list for houses and small multifamily before they go public.", "Join the list", "/#deal-list")}`;
write("/investors.html", layout({ path: "/investors.html", title: "Dayton Multifamily Investing, Private Lending & Off-Market Deals | Charis", description: "Charis buys and holds 2 to 20 unit multifamily in Dayton and partners with private lenders and wholesalers. Sell your building or explore opportunities.", body: invBody, active: "/investors.html", ogImage: "/img/multifamily.webp", ld: [crumbs([["Home", "/"], ["Investors", "/investors.html"]])] }), { priority: "0.8" });

/* ---------------- Projects ---------------- */
const gallery = [
  ["kitchen", "Kitchen renovation", "Shaker cabinets, quartz tops, and durable LVP flooring", "Renovation"],
  ["bath", "Full bath remodel", "Tile surround, matte black fixtures, and a new vanity", "Renovation"],
  ["exterior-flip", "Exterior refresh", "New siding, roof, door, and landscaping", "Renovation"],
  ["mtr-living", "Furnished living room", "Designed for 30+ day guests", "Midterm Rental"],
  ["mtr-bedroom", "Guest bedroom and workspace", "Blackout curtains and a real desk", "Midterm Rental"],
  ["multifamily", "Small multifamily", "Brick fourplex with updated windows and entries", "Multifamily"],
  ["renovation", "Rough-in stage", "Framing and drywall, managed in-house", "Renovation"],
  ["porch", "Porch restoration", "Paint, door, and curb appeal", "Renovation"],
  ["hero-home", "Brick foursquare", "Restored porch, trim, and front door", "Renovation"],
];
const projBody = `
${hero({ kicker: "Project gallery", h1: "Our work, room by room", lede: "Renovations, furnished midterm rentals, and multifamily improvements across the Dayton region.", image: "kitchen", alt: "Renovated kitchen", small: true })}
<section class="section">
  <div class="wrap">
    <div class="filters" role="group" aria-label="Filter projects">${["All", "Renovation", "Midterm Rental", "Multifamily"].map((c, i) => `<button type="button" class="chip-btn${i === 0 ? " on" : ""}" data-filter="${c}">${c}</button>`).join("")}</div>
    <div class="masonry" data-gallery>
      ${gallery.map(([im, t, d, c]) => `<figure class="m-item" data-cat="${c}"><button type="button" class="m-open" data-full="/img/${im}.webp" data-cap="${esc(t + ": " + d)}" aria-label="Enlarge ${esc(t)}">${img(im, t + ", " + d, { sizes: "(max-width: 760px) 100vw, 33vw" })}</button><figcaption><span class="meta">${c}</span><strong>${t}</strong><span>${d}</span></figcaption></figure>`).join("")}
    </div>
    <p class="small center">Project photos shown are representative of our finish standards. Ask us for addresses and before-and-after photos of specific completed projects.</p>
  </div>
</section>
<dialog class="lightbox" data-lightbox><button type="button" class="lb-close" aria-label="Close" data-lb-close>&times;</button><img alt=""><p></p></dialog>
${ctaBand("Have a house that needs this kind of work?", "We buy properties in any condition and handle the renovation ourselves.", "Get a cash offer", "/sell-your-house.html#offer")}`;
write("/projects.html", layout({ path: "/projects.html", title: "Renovation & Rental Project Gallery | Charis Property Solutions, Dayton OH", description: "See Charis renovation, furnished midterm rental, and multifamily projects across Dayton, Kettering, Centerville and Beavercreek, Ohio.", body: projBody, active: "/projects.html", ogImage: "/img/kitchen.webp", ld: [crumbs([["Home", "/"], ["Projects", "/projects.html"]])] }));

/* ---------------- Videos ---------------- */
const videos = [
  ["hero", "Charis Property Solutions: Homes made ready", "A look at the kind of homes we restore and care for across the Miami Valley.", "0:08"],
  ["mtr-tour", "Furnished midterm rental tour", "Walk through the living room, bedroom, workspace, kitchen, and bath of a move-in-ready home.", "0:26"],
  ["renovation-reel", "From rough-in to finished", "How a Charis renovation comes together, from framing to final finishes.", "0:22"],
];
const vidLd = videos.map(([f, t, d, dur]) => ({ "@context": "https://schema.org", "@type": "VideoObject", name: t, description: d, thumbnailUrl: SITE.url + `/video/${f}-poster.jpg`, contentUrl: SITE.url + `/video/${f}.mp4`, uploadDate: "2026-12-04", duration: "PT" + dur.replace("0:", "") + "S" }));
const vidBody = `
${hero({ kicker: "Videos", h1: "See the homes and the work", lede: "Tours, renovation reels, and short explainers from the Charis team.", image: "street", alt: "Dayton residential street", small: true })}
<section class="section">
  <div class="wrap video-grid">
    ${videos.map(([f, t, d], i) => `<article class="video${i === 0 ? " video-lg" : ""}"><video controls preload="none" playsinline poster="/video/${f}-poster.jpg"><source src="/video/${f}.mp4" type="video/mp4"></video><h2>${t}</h2><p>${d}</p></article>`).join("")}
  </div>
</section>
<section class="section section-alt"><div class="wrap narrow center"><h2>Want a live video walkthrough?</h2><p>Out of town and considering a furnished stay, or selling a house remotely? We can do a live video tour at a time that works for you.</p><a class="btn" href="/contact.html">Schedule a video call</a></div></section>`;
write("/videos.html", layout({ path: "/videos.html", title: "Videos: Rental Tours & Renovation Reels | Charis Property Solutions", description: "Watch furnished midterm rental tours and renovation reels from Charis Property Solutions in Dayton, Ohio.", body: vidBody, active: "/videos.html", ld: [...vidLd, crumbs([["Home", "/"], ["Videos", "/videos.html"]])] }));

/* ---------------- Blog ---------------- */
const blogBody = `
<section class="page-head"><div class="wrap"><p class="kicker">The Charis blog</p><h1>Guides for Dayton sellers, guests, and investors</h1><p class="lede-dark">Practical, plain-English articles on selling a house, furnished midterm stays, and investing in the Miami Valley.</p></div></section>
<section class="section pt0">
  <div class="wrap">
    <a class="feature-post" href="/blog/${POSTS[0].slug}.html"><div class="post-img">${img(POSTS[0].image, POSTS[0].alt, { sizes: "(max-width: 760px) 100vw, 60vw" })}</div><div class="post-body"><p class="meta">${POSTS[0].category} &middot; ${fmt(POSTS[0].date)}</p><h2>${POSTS[0].title}</h2><p>${POSTS[0].description}</p><span class="text-link">Read the guide ${ICON.arrow}</span></div></a>
    <div class="post-grid">${POSTS.slice(1).map(postCard).join("")}</div>
  </div>
</section>`;
write("/blog/", layout({ path: "/blog/", title: "Real Estate Blog: Selling, Midterm Rentals & Investing in Dayton | Charis", description: "Guides on selling a house as-is in Dayton, furnished midterm rentals for travel nurses, inherited homes, BRRRR, and multifamily investing in Ohio.", body: blogBody, active: "/blog/", ld: [{ "@context": "https://schema.org", "@type": "Blog", name: "The Charis Blog", url: SITE.url + "/blog/" }] }), { priority: "0.8" });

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
    <aside class="article-side"><div class="side-card"><h2>${cta[0]}</h2><p>Talk with a local team. Call or text <a href="tel:${SITE.phoneHref}">${SITE.phone}</a>.</p><a class="btn btn-block" href="${cta[2]}">${cta[1]}</a></div></aside>
  </div>
</article>
<section class="section section-alt"><div class="wrap"><div class="section-head"><h2>Keep reading</h2></div><div class="post-grid">${related.map(postCard).join("")}</div></div></section>`;
  write(`/blog/${p.slug}.html`, layout({ path: `/blog/${p.slug}.html`, title: `${p.title} | Charis`, description: p.description, body, active: "/blog/", ogImage: `/img/${p.image}.webp`, ld: [{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, image: SITE.url + `/img/${p.image}.webp`, datePublished: p.date, dateModified: p.date, author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: SITE.url + "/brand/logo-stack.png" } }, mainEntityOfPage: SITE.url + `/blog/${p.slug}.html` }, crumbs([["Home", "/"], ["Blog", "/blog/"], [p.short, `/blog/${p.slug}.html`]])] }), { priority: "0.6" });
}

/* ---------------- About ---------------- */
const aboutBody = `
${hero({ kicker: "About Charis", h1: "Grace in every home", lede: "Charis comes from the Greek word for grace. It is how we try to treat every seller, guest, resident, and partner.", image: "hero-home", alt: "Restored brick foursquare home in autumn", small: true })}
<section class="section">
  <div class="wrap split">
    <div>
      <p class="kicker">Our story</p>
      <h2>Built by people who build</h2>
      <p>Charis Property Solutions is a Dayton-area real estate company focused on four things: furnished midterm housing, buying houses directly from owners, quality renovations, and long-term multifamily ownership.</p>
      <p>Our leadership also runs a working general contracting company. That means we understand houses from the foundation up. We know what repairs really cost, how to schedule them, and how to do them right the first time. It is the reason our offers are dependable, our rentals are well maintained, and our partners trust our numbers.</p>
      <p>We are based in Centerville and focused on Montgomery and Greene Counties. We plan to own homes here for decades, so we treat every property and every relationship that way.</p>
    </div>
    <figure class="split-media">${img("keys", "House keys on a kitchen counter")}</figure>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <div class="section-head"><p class="kicker">What we value</p><h2>How we do business</h2></div>
    <div class="pillars">
      <div><h3>Integrity</h3><p>We explain our numbers, keep our word, and put everything in writing.</p></div>
      <div><h3>Craftsmanship</h3><p>We renovate with durable materials and licensed trades where required.</p></div>
      <div><h3>Hospitality</h3><p>Guests and residents get clean, comfortable homes and quick responses.</p></div>
      <div><h3>Community</h3><p>Every restored house strengthens a street. We invest for the long run.</p></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap team">
    <div class="team-card"><img src="/brand/logo-stack.png" alt="Charis Property Solutions logo" width="500" height="708" loading="lazy"><div><h3>Sheri Wilson</h3><p class="meta">Property Manager</p><p>Sheri oversees guest stays, resident relationships, and day-to-day operations for Charis homes.</p><p><a href="tel:${SITE.phoneHref}">${SITE.phone}</a> &middot; <a href="mailto:${SITE.email}">Email</a></p></div></div>
  </div>
</section>
${ctaBand("Let's talk about your property", "Selling, renting, or investing, we would be glad to help.", "Contact us", "/contact.html")}`;
write("/about.html", layout({ path: "/about.html", title: "About Charis Property Solutions | Dayton Real Estate Company", description: "Charis Property Solutions is a Centerville, Ohio real estate company led by a general contractor, focused on midterm rentals, home buying, renovation and multifamily.", body: aboutBody, active: "/about.html", ld: [crumbs([["Home", "/"], ["About", "/about.html"]])] }));

/* ---------------- Contact ---------------- */
const contactBody = `
<section class="page-head"><div class="wrap"><p class="kicker">Contact</p><h1>Talk with the Charis team</h1><p class="lede-dark">Call, text, email, or send a message. Requests come in 24 hours a day, and we reply as soon as we can, usually within one business day.</p></div></section>
<section class="section pt0">
  <div class="wrap split split-form">
    <div class="contact-list">
      <a class="contact-item" href="tel:${SITE.phoneHref}">${ICON.phone}<span><strong>Call or text</strong>${SITE.phone}</span></a>
      <a class="contact-item" href="mailto:${SITE.email}">${ICON.mail}<span><strong>Email</strong>${SITE.email}</span></a>
      <div class="contact-item">${ICON.pin}<span><strong>Office</strong>${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.zip}</span></div>
      <iframe class="map" title="Map to Charis office" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(`${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.zip}`)}&output=embed"></iframe>
    </div>
    <div>${contactForm()}</div>
  </div>
</section>`;
write("/contact.html", layout({ path: "/contact.html", title: "Contact Charis Property Solutions | Centerville & Dayton, OH", description: "Contact Charis Property Solutions in Centerville, Ohio. Call (937) 479-4016 about selling a house, furnished midterm rentals, or investing in Dayton real estate.", body: contactBody, active: "/contact.html", ld: [crumbs([["Home", "/"], ["Contact", "/contact.html"]])] }));

/* ---------------- Privacy, thanks, 404 ---------------- */
write("/privacy.html", layout({ path: "/privacy.html", title: "Privacy Policy | Charis Property Solutions", description: "How Charis Property Solutions collects and uses information submitted through this website.", body: `<section class="page-head"><div class="wrap narrow"><h1>Privacy policy</h1><p class="meta">Last updated ${fmt("2026-12-04")}</p></div></section><section class="section pt0"><div class="wrap narrow prose">
<p>${SITE.legal} ("Charis") operates this website. This policy explains what we collect and how we use it.</p>
<h2>Information we collect</h2><p>When you submit a form, we collect the details you provide, such as your name, phone number, email, property address, and message. We do not sell your personal information.</p>
<h2>How we use it</h2><p>We use your information to respond to your request, prepare offers, match you with housing, and send updates you asked for. If you agreed to be contacted, we may call, text, or email you. You can opt out at any time by replying STOP to texts or asking us by email.</p>
<h2>Service providers</h2><p>Form submissions are delivered to our business email through a third-party form delivery service. Our site is hosted by a third-party provider that may log basic technical data such as IP address and browser type.</p>
<h2>Contact</h2><p>Questions about privacy: <a href="mailto:${SITE.email}">${SITE.email}</a> or ${SITE.phone}.</p></div></section>` }), { priority: "0.2" });
write("/404.html", layout({ path: "/404.html", noindex: true, title: "Page not found | Charis", description: "Page not found.", body: `<section class="page-head"><div class="wrap narrow center"><h1>We couldn't find that page</h1><p class="lede-dark">Try one of these instead.</p><div class="cta-row center-row"><a class="btn" href="/">Home</a><a class="btn btn-outline" href="/sell-your-house.html">Sell your house</a><a class="btn btn-outline" href="/midterm-rentals.html">Furnished rentals</a></div></div></section>` }), { sitemap: false });

/* ---------------- SEO files ---------------- */
const today = "2026-12-04";
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([p, pr]) => `  <url><loc>${SITE.url}${p}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
if (process.env.CNAME) fs.writeFileSync(path.join(OUT, "CNAME"), process.env.CNAME + "\n");
console.log("built", pages.length, "pages ->", OUT, "base:", BASE || "/", "url:", SITE.url);
