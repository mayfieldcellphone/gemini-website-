import fs from 'fs';
import path from 'path';
import { brands } from '../src/data/brands';
import { servicesData } from '../src/data/services';
import { blogPosts } from '../src/data/blogs';
import { suburbs, seoServices } from '../src/data/suburbs';
import { modelRepairData } from '../src/data/modelData';
import { extraSuburbs } from '../src/data/extraSuburbs';

const BASE_URL = 'https://mayfieldphonerepair.com.au';
const TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Sydney' }).format(new Date());

// High-value core static pages
const staticPages = [
  { route: '', priority: '1.0', changefreq: 'weekly' },
  { route: '/quote', priority: '0.9', changefreq: 'weekly' },
  { route: '/repair-guides', priority: '0.8', changefreq: 'monthly' },
  { route: '/repair-guides/phone-screen-repair-newcastle', priority: '0.8', changefreq: 'monthly' },
  { route: '/repair-guides/phone-battery-replacement-newcastle', priority: '0.8', changefreq: 'monthly' },
  { route: '/repair-guides/water-damage-phone-repair', priority: '0.8', changefreq: 'monthly' },
  { route: '/repair-guides/iphone-repair-newcastle', priority: '0.8', changefreq: 'monthly' },
  { route: '/repair-guides/samsung-repair-newcastle', priority: '0.8', changefreq: 'monthly' },
  { route: '/blog', priority: '0.8', changefreq: 'weekly' },
  { route: '/phone-repair-warranty-australia-guide', priority: '0.7', changefreq: 'monthly' },
  { route: '/insurance-claim-repairs', priority: '0.7', changefreq: 'monthly' },
  { route: '/payment-options', priority: '0.7', changefreq: 'monthly' },
  { route: '/sell-your-phone', priority: '0.7', changefreq: 'monthly' },
  { route: '/about-us', priority: '0.7', changefreq: 'monthly' },
  { route: '/after-hours', priority: '0.7', changefreq: 'monthly' },
  { route: '/second-hand-phones', priority: '0.8', changefreq: 'weekly' },
  { route: '/accessories', priority: '0.7', changefreq: 'monthly' },
  { route: '/corporate-repairs', priority: '0.7', changefreq: 'monthly' },
  { route: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { route: '/terms-of-service', priority: '0.3', changefreq: 'yearly' },
  { route: '/sitemap', priority: '0.5', changefreq: 'monthly' },
];

function escapeXml(unsafe: string) {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
    }
    return c;
  });
}

function generateSitemap() {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  // 1. Core Static Pages
  staticPages.forEach(({ route, priority, changefreq }) => {
    xml += `  <url>\n    <loc>${BASE_URL}${route}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
  });

  // 2. High-Authority Brand Hubs (Apple, Samsung, Google Pixel, etc.)
  brands.forEach(brand => {
    xml += `  <url>\n    <loc>${BASE_URL}/brand/${escapeXml(brand.id)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
  });

  // 3. High-Authority Core Service Hubs (Screen, Battery, Water Damage, etc.)
  servicesData.forEach(service => {
    xml += `  <url>\n    <loc>${BASE_URL}/service/${escapeXml(service.id)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
  });

  // 4. Model-Specific High-Intent Landing Pages (iPhone 11-17, Galaxy S23-S26, A-Series, iPad)
  modelRepairData.forEach(model => {
    const brandPath = model.brand === 'apple' ? 'iphone' : model.brand;
    const loc = `${BASE_URL}/${brandPath}/${escapeXml(model.slug)}`;
    xml += `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
  });

  // 5. Comprehensive Local Suburb & Service Authority Hubs (Content-Rich, Self-Referencing)
  suburbs.forEach(suburb => {
    seoServices.forEach(srv => {
      const loc = `${BASE_URL}/${escapeXml(srv.id)}/${escapeXml(suburb.id)}`;
      const priority = srv.id === 'phone-repair' ? '0.8' : '0.7';
      xml += `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
    });
  });

  // 5b. Extra suburb hubs (one /phone-repair/<suburb> page each, see scripts/prerender-orphans.ts)
  extraSuburbs.forEach(suburb => {
    xml += `  <url>\n    <loc>${BASE_URL}/phone-repair/${escapeXml(suburb.id)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
  });

  // 6. Educational Technical Blog Posts & Repair Guides (skip future-dated posts: prerender.ts skips them too)
  blogPosts.filter(post => !post.date || post.date <= TODAY).forEach(post => {
    xml += `  <url>\n    <loc>${BASE_URL}/blog/${escapeXml(post.slug)}</loc>\n    <lastmod>${post.date || TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
  });

  xml += '</urlset>';

  const publicPath = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicPath)) {
    fs.mkdirSync(publicPath, { recursive: true });
  }
  
  fs.writeFileSync(path.join(publicPath, 'sitemap.xml'), xml);
  const totalUrls = staticPages.length + brands.length + servicesData.length + modelRepairData.length + (suburbs.length * seoServices.length) + extraSuburbs.length + blogPosts.filter(p => !p.date || p.date <= TODAY).length;
  console.log(`✅ Content-rich sitemap generated with ${totalUrls} authoritative URLs.`);
}

generateSitemap();
