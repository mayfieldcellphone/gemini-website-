/**
 * Runs right after scripts/prerender.ts. Closes the gap between "URLs the site links to"
 * and "URLs that have their own pre-rendered HTML".
 *
 * Why: any route without a file in dist/ falls through to the SPA shell (/index.html), which
 * is the HOMEPAGE document - homepage title, H1 and canonical. Googlebot (and crawlers like
 * Screpy) then see ~50+ pages that are duplicates of the homepage.
 *
 * What this does:
 *  1. Pre-renders one hub page per suburb in src/data/extraSuburbs.ts (/phone-repair/<id>).
 *  2. Pre-renders /insurance-claim-repairs (an SPA-only route that had no static HTML).
 *  3. Re-points internal links that target non-existent URLs to the closest real page
 *     (or drops the <a> wrapper if there is no sensible target) so no dead link ships.
 *
 * It clones the shared nav/footer/head from an already-built page, so it never drifts from
 * the real layout. scripts/verify-build.ts fails the build if any internal link is still dead.
 */
import fs from 'fs';
import path from 'path';
import { extraSuburbs } from '../src/data/extraSuburbs';

const DIST = path.join(process.cwd(), 'dist');
const BASE = 'https://mayfieldphonerepair.com.au';
const PHONE = '(02) 4049 1735';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function walk(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'assets') walk(p, out); }
    else if (e.name === 'index.html') out.push(p);
  }
  return out;
}
const routeOf = (f: string) => {
  const r = path.relative(DIST, path.dirname(f));
  return r === '' ? '/' : '/' + r.split(path.sep).join('/');
};

// ---- template: any real suburb page that was already built ----
let template = '';
const candidatePaths = [
  path.join(DIST, 'phone-repair', 'waratah', 'index.html'),
  path.join(DIST, 'phone-repair', 'mayfield', 'index.html'),
  path.join(DIST, 'service', 'screen-repair', 'index.html'),
  path.join(DIST, 'service', 'battery-replacement', 'index.html'),
];
for (const cand of candidatePaths) {
  if (fs.existsSync(cand)) {
    const raw = fs.readFileSync(cand, 'utf-8');
    if (raw.includes('<article')) {
      template = raw;
      break;
    }
  }
}
if (!template) {
  const fallback = path.join(DIST, 'phone-repair', 'waratah', 'index.html');
  if (fs.existsSync(fallback)) template = fs.readFileSync(fallback, 'utf-8');
  else throw new Error('prerender-orphans: template page missing - run prerender first');
}

function replaceMain(html: string, article: string): string {
  const h1 = html.indexOf('<h1');
  const start = h1 >= 0 ? html.lastIndexOf('<article', h1) : html.indexOf('<article');
  const end = h1 >= 0 ? html.indexOf('</article>', h1) : html.lastIndexOf('</article>');
  if (start >= 0 && end >= 0 && end > start) {
    return html.slice(0, start) + article + html.slice(end + '</article>'.length);
  }
  const rootIdx = html.indexOf('<div id="root">');
  if (rootIdx >= 0) {
    return html.replace(/<div id=["']root["'][^>]*>[\s\S]*?<\/div>/, `<div id="root">${article}</div>`);
  }
  throw new Error(`prerender-orphans: could not locate <article> or #root in template: h1=${h1}, start=${start}, end=${end}`);
}

function buildPage(route: string, title: string, desc: string, schema: unknown, article: string) {
  const url = `${BASE}/${route}`;
  let h = template;
  h = h.replace(/<title[^>]*>[\s\S]*?<\/title>/, `<title data-rh="true">${esc(title)}</title>`);
  h = h.replace(/<meta data-rh="true" name="description"[^>]*\/?>/, `<meta data-rh="true" name="description" content="${esc(desc)}" />`);
  h = h.replace(/<link[^>]+rel="canonical"[^>]*\/?>/, `<link data-rh="true" rel="canonical" href="${url}" />`);
  h = h.replace(/(<meta[^>]+property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
  h = h.replace(/(<meta[^>]+property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  h = h.replace(/(<meta[^>]+property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  h = h.replace(/(<meta[^>]+name="twitter:url" content=")[^"]*(")/, `$1${url}$2`);
  h = h.replace(/(<meta[^>]+name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
  h = h.replace(/(<meta[^>]+name="twitter:description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  h = h.replace(/<script[^>]+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/, `<script data-rh="true" type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n    </script>`);
  h = replaceMain(h, article);
  const dir = path.join(DIST, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), h, 'utf-8');
}

// ---- 1. suburb hubs ----
const hubLinks = [
  ['Mayfield', '/phone-repair/mayfield'], ['Waratah', '/phone-repair/waratah'], ['Hamilton', '/phone-repair/hamilton'],
  ['Newcastle', '/phone-repair/newcastle'], ['Charlestown', '/phone-repair/charlestown'], ['Maitland', '/phone-repair/maitland'],
];
for (const s of extraSuburbs) {
  const route = `phone-repair/${s.id}`;
  const title = `Phone Repair ${s.name} | Mayfield Phone Repair`;
  const desc = `Phone repair for ${s.name} NSW. Fast 30-min screen & battery service at 276 Maitland Rd Mayfield. 90-day warranty. Call ${PHONE}.`;
  const article = `<article>
          <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>Phone Repair ${s.name}</span></nav>
          <header>
            <h1>Phone Repair ${s.name} | Express Service in Mayfield</h1>
            <p>Need fast, reliable phone repair in <strong>${s.name}</strong>? <strong>Mayfield Phone Repair</strong> is an independent local workshop at <strong>276 Maitland Rd, Mayfield NSW 2304</strong>. Walk-ins are welcome and most screen and battery repairs are finished in 30 to 60 minutes with a 90-day warranty.</p>
          </header>
          <section>
            <h2>Repairs We Do for ${s.name} Customers</h2>
            <ul>
              <li><a href="/service/screen-repair">Screen repair</a> for iPhone, Samsung Galaxy and Google Pixel</li>
              <li><a href="/service/battery-replacement">Battery replacement</a> for phones, tablets and laptops</li>
              <li><a href="/service/water-damage">Water damage repair</a> including ultrasonic cleaning</li>
              <li><a href="/service/charging-port-repair">Charging port repair</a> and cleaning</li>
              <li><a href="/service/ipad-repair">iPad repair</a> and <a href="/service/macbook-repair">MacBook repair</a></li>
              <li>Brand specialists: <a href="/brand/apple">Apple</a>, <a href="/brand/samsung">Samsung</a>, <a href="/brand/google">Google Pixel</a></li>
            </ul>
          </section>
          <section>
            <h2>Visit Mayfield Phone Repair from ${s.name}</h2>
            <p>Find us at 276 Maitland Rd, Mayfield NSW 2304, or call <a href="tel:0240491735">${PHONE}</a>. Not sure what is wrong with your device? Bring it in for a diagnosis, or <a href="/quote">get a free quote</a> online first.</p>
          </section>
          <section>
            <h2>${s.name} Phone Repair FAQs</h2>
            <h3>Do I need an appointment?</h3>
            <p>No appointment is needed. Walk-ins are welcome, and you can also <a href="/quote">request a quote online</a>.</p>
            <h3>How long does a screen repair take?</h3>
            <p>Most iPhone and Samsung screen replacements take 30 to 60 minutes while you wait.</p>
            <h3>Is there a warranty on repairs?</h3>
            <p>Yes. Every repair comes with a 90-day parts and labour warranty.</p>
          </section>
          <section>
            <h2>Other Areas We Serve</h2>
            <p>${hubLinks.map(([n, h]) => `<a href="${h}">Phone Repair ${n}</a>`).join(' • ')}</p>
          </section>
        </article>`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service', '@id': `${BASE}/${route}#service`, serviceType: 'Mobile Phone Repair',
        name: `Phone Repair for ${s.name} NSW`, url: `${BASE}/${route}`,
        provider: { '@id': `${BASE}/#organization` }, areaServed: { '@type': 'Place', name: `${s.name} NSW` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
          { '@type': 'ListItem', position: 2, name: `Phone Repair ${s.name}`, item: `${BASE}/${route}` },
        ],
      },
    ],
  };
  buildPage(route, title, desc, schema, article);
}
console.log(`✅ Pre-rendered ${extraSuburbs.length} extra suburb hub pages (/phone-repair/*).`);

// ---- 2. /insurance-claim-repairs (SPA-only route, text mirrors src/pages/InsuranceClaimPage.tsx) ----
buildPage(
  'insurance-claim-repairs',
  'Insurance Claim Phone Repairs Newcastle | Mayfield',
  'Phone repair covered by insurance? We issue inspection reports and itemised quotes for Australian insurers. 276 Maitland Rd Mayfield. Reports within 1 hour.',
  {
    '@context': 'https://schema.org', '@type': 'WebPage', name: 'Insurance Claim Phone Repairs in Newcastle',
    url: `${BASE}/insurance-claim-repairs`, publisher: { '@id': `${BASE}/#organization` },
  },
  `<article>
          <header>
            <h1>Insurance Claim Phone Repairs in Newcastle — We Handle the Paperwork</h1>
            <p>Need a phone repair covered by home, contents, travel, or business insurance? We issue formal diagnostic inspection reports and itemised quotes for all major Australian insurers. Fast local turnaround in Mayfield.</p>
            <p>Need an emergency claim report today? Walk into our Mayfield shop at 276 Maitland Rd or call us on ${PHONE}. Reports are generated within 1 hour.</p>
          </header>
          <section>
            <h2>How Insurance Claim Phone Repairs Work</h2>
            <ol>
              <li>Confirm accidental damage coverage with your provider.</li>
              <li>Bring your device to 276 Maitland Rd for a physical assessment.</li>
              <li>We generate a formal PDF report and itemised quote for your insurer.</li>
              <li>Submit our documentation to claim your payout or repair approval.</li>
              <li>We restore your device in under 60 minutes.</li>
            </ol>
          </section>
          <section>
            <h2>What We Provide for Your Claim</h2>
            <ul>
              <li>Official inspection report with IMEI, serial number and a physical damage breakdown.</li>
              <li>Itemised GST quote with line-item costs for parts and labour.</li>
              <li>High-resolution photographic evidence of the damage.</li>
              <li>ABN-registered tax invoice for easy reimbursement.</li>
            </ul>
          </section>
          <section>
            <h2>What to Look For in Your Policy Before You Call Us</h2>
            <ul>
              <li>Accidental damage option: check whether portable items outside the home are covered.</li>
              <li>Choice of repairer: you can generally ask for a local repairer instead of mail-in logistics.</li>
              <li>Excess amount: make sure your repair quote exceeds your excess.</li>
            </ul>
            <p>Visit 276 Maitland Rd, Mayfield NSW 2304 or <a href="/quote">request a free quote</a>.</p>
          </section>
        </article>`,
);
console.log('✅ Pre-rendered /insurance-claim-repairs.');

// ---- 2b. /phone-repair-warranty-australia-guide, /payment-options, /sell-your-phone ----
buildPage(
  'phone-repair-warranty-australia-guide',
  'Phone Repair Warranty Guide Australia | Mayfield Phone Repair',
  'Understand your 90-day repair warranty and Australian Consumer Law rights for phone screen and battery repairs in Mayfield & Newcastle.',
  {
    '@context': 'https://schema.org', '@type': 'WebPage', name: 'Phone Repair Warranty Guide Australia',
    url: `${BASE}/phone-repair-warranty-australia-guide`, publisher: { '@id': `${BASE}/#organization` },
  },
  `<article>
          <header>
            <h1>Phone Repair Warranty Guide — 90-Day Guarantee &amp; Australian Consumer Law</h1>
            <p>Every screen, battery, and charging port repair at Mayfield Phone Repair (276 Maitland Rd, Mayfield NSW 2304) includes our written 90-day warranty on parts and workmanship, alongside your statutory rights under Australian Consumer Law.</p>
          </header>
          <section>
            <h2>What Our 90-Day Repair Warranty Covers</h2>
            <ul>
              <li>Manufacturing defects in fitted replacement screens, batteries, or charging ports</li>
              <li>Touch digitizer malfunctions, dead pixels, or workmanship faults without new impact damage</li>
              <li>Face-to-face re-inspection at our Mayfield workshop open 7 days a week</li>
            </ul>
            <p>Need a repair or warranty check? Visit 276 Maitland Rd, Mayfield NSW 2304, call <a href="tel:0240491735">${PHONE}</a>, or <a href="/quote">request a free quote</a>.</p>
          </section>
        </article>`,
);

buildPage(
  'payment-options',
  'Afterpay & Zip Phone Repair Newcastle | Payment Options',
  'Split your phone, tablet, or laptop repair into 4 interest-free payments with Afterpay or Zip Pay at Mayfield Phone Repair in Newcastle.',
  {
    '@context': 'https://schema.org', '@type': 'WebPage', name: 'Phone Repair Payment Options Mayfield Newcastle',
    url: `${BASE}/payment-options`, publisher: { '@id': `${BASE}/#organization` },
  },
  `<article>
          <header>
            <h1>Afterpay &amp; Zip — Split Your Phone Repair into 4 Payments</h1>
            <p>Fix your iPhone, Samsung, Google Pixel, or laptop today at Mayfield Phone Repair (276 Maitland Rd, Mayfield) and pay in 4 fortnightly interest-free instalments with Afterpay or Zip Pay, alongside EFTPOS, Apple Pay, and card.</p>
          </header>
          <section>
            <h2>Accepted Payment Methods in Store</h2>
            <ul>
              <li>Afterpay and Zip Pay (4 interest-free instalments)</li>
              <li>Cash, EFTPOS, Visa, Mastercard, Apple Pay, and Google Pay</li>
              <li>Itemised ABN tax invoices for business and <a href="/insurance-claim-repairs">insurance claims</a></li>
            </ul>
            <p>Walk into 276 Maitland Rd, Mayfield or <a href="/quote">get a free quote</a> first.</p>
          </section>
        </article>`,
);

buildPage(
  'sell-your-phone',
  'Sell My Phone Newcastle | Get an Offer | Mayfield Phone Repair',
  "Sell your new or working phone in Newcastle. Tell us the model and we'll contact you with an offer. Working, unlocked phones only. Mayfield NSW.",
  {
    '@context': 'https://schema.org', '@type': 'WebPage', name: 'Sell Your Phone in Newcastle',
    url: `${BASE}/sell-your-phone`, publisher: { '@id': `${BASE}/#organization` },
  },
  `<article>
          <header>
            <h1>Sell Your Phone in Newcastle &mdash; Get an Offer</h1>
            <p>Mayfield Phone Repair (276 Maitland Rd, Mayfield NSW 2304) buys new and working phones (newer models only). Tell us about your phone and we'll get back to you with an offer, or put its value toward one of our tested <a href="/second-hand-phones">second-hand phones</a>.</p>
          </header>
          <section>
            <h2>Phones We Buy</h2>
            <ul>
              <li>New or working phones, newer models</li>
              <li>In full working order</li>
              <li>Not locked to an Apple ID, Google account or phone carrier</li>
            </ul>
            <p>We can't buy cracked or broken phones, phones with water damage, very old models, or phones that are locked, blocked or reported stolen.</p>
          </section>
          <section>
            <h2>How Selling Your Phone Works</h2>
            <ol>
              <li>Tell us about your phone online or call <a href="tel:0240491735">${PHONE}</a>.</li>
              <li>We contact you with an offer.</li>
              <li>Bring the phone and photo ID to 276 Maitland Rd, Mayfield. We check it works and isn't blocked or reported stolen, then confirm the offer.</li>
            </ol>
            <p>Open Mon&ndash;Fri 9am&ndash;5pm, Sat 10am&ndash;4pm, Sun 10am&ndash;2pm.</p>
          </section>
        </article>`,
);
console.log('✅ Pre-rendered /phone-repair-warranty-australia-guide, /payment-options, and /sell-your-phone.');

// ---- 3. re-point or unlink dead internal links ----
const have = new Set(walk(DIST).map(routeOf));
const extraIds = new Set(extraSuburbs.map(s => s.id));
const REMAP: Record<string, string> = {
  '/service/phone-repair': '/',
  '/service/iphone-repair': '/brand/apple',
  '/service/samsung-repair': '/brand/samsung',
  '/service/water-damage-repair': '/service/water-damage',
  '/service/laptop-macbook-repair': '/service/macbook-repair',
  '/service/iphone-screen-repair': '/service/screen-repair',
  '/newcastle': '/phone-repair/newcastle',
  '/warranty-guide': '/phone-repair-warranty-australia-guide',
  '/trade-in': '/sell-your-phone',
};
function resolve(href: string): string | null {
  const [pathname, rest = ''] = href.split(/(?=[?#])/);
  const clean = pathname.replace(/(.)\/$/, '$1');
  if (have.has(clean)) return null; // already fine
  if (REMAP[clean] && have.has(REMAP[clean])) return REMAP[clean] + rest;
  const seg = clean.split('/').filter(Boolean);
  if (seg.length === 2 && extraIds.has(seg[1]) && have.has(`/phone-repair/${seg[1]}`)) return `/phone-repair/${seg[1]}` + rest; // /<service>/<extra suburb> -> hub
  if (seg[0] === 'blog' && seg.length === 2) return '/blog' + rest; // unpublished/unknown post
  return ''; // no sensible target: unlink
}
let rewritten = 0, unlinked = 0;
for (const f of walk(DIST)) {
  const before = fs.readFileSync(f, 'utf-8');
  const after = before.replace(/<a\b([^>]*?)href="(\/[^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, (m, a, href, b, inner) => {
    if (/\.[a-z0-9]{2,5}($|[?#])/i.test(href) || href.startsWith('/assets')) return m;
    const r = resolve(href);
    if (r === null) return m;
    if (r === '') { unlinked++; return inner; }
    rewritten++;
    return `<a${a}href="${r}"${b}>${inner}</a>`;
  });
  if (after !== before) fs.writeFileSync(f, after, 'utf-8');
}
console.log(`✅ Link repair: ${rewritten} links re-pointed, ${unlinked} dead links unlinked.`);
