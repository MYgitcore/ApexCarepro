import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const data = JSON.parse(fs.readFileSync(path.join(root,'src/content/pages.json'),'utf8'));
const dist = path.join(root,'dist');
const template = fs.readFileSync(path.join(dist,'index.html'),'utf8');
const esc = (s='') => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const site = data.site;
function schema(page){
  const url = 'https://apexductcleaning.com' + page.route;
  const graph = [
    {"@type":"HVACBusiness","@id":"https://apexductcleaning.com/#business","name":"Apex Duct Cleaning","url":"https://apexductcleaning.com/","logo":"https://apexductcleaning.com/images/apex-logo-transparent.png","image":"https://apexductcleaning.com/images/apex-branded-truck-houston.webp","slogan":site.tagline,"telephone":"+1-608-925-0728","email":site.email,"priceRange":"$$","areaServed":[{"@type":"City","name":"Houston","addressRegion":"TX"}],"address":{"@type":"PostalAddress","addressLocality":"Houston","addressRegion":"TX","addressCountry":"US"},"sameAs":["https://facebook.com/apexductcleaningusa"],"contactPoint":{"@type":"ContactPoint","telephone":"+1-608-925-0728","contactType":"customer service","areaServed":"US","availableLanguage":["en"]}},
  ];
  if(page.faqs && page.faqs.length) graph.push({"@type":"FAQPage","mainEntity":page.faqs.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))});
  if(page.route!=='/') graph.push({"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://apexductcleaning.com/"},{"@type":"ListItem","position":2,"name":page.h1,"item":url}]});
  if(page.service){ const s={"@type":"Service","name":page.h1,"serviceType":page.service,"provider":{"@id":"https://apexductcleaning.com/#business"},"areaServed":{"@type":"City","name":"Houston","addressRegion":"TX"},"url":url,"description":page.answer}; if(page.price) s.offers={"@type":"Offer","priceCurrency":"USD","price":page.price,"description":"Starting price; written quote before work, pay after job done."}; graph.push(s); }
  return JSON.stringify({"@context":"https://schema.org","@graph":graph});
}
function body(page){
  const sections = page.sections.map(s=>`<section><h2>${esc(s.h2)}</h2><p>${esc(s.body)}</p>${s.img?`<img src="${s.img}" alt="${esc(s.alt)}" width="900" height="720" loading="lazy">`:''}</section>`).join('\n');
  const faqs = (page.faqs||[]).map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n');
  return `<header><nav><a href="/">Home</a> <a href="/air-duct-cleaning-houston/">Air Duct Cleaning</a> <a href="/dryer-vent-cleaning-houston/">Dryer Vent Cleaning</a> <a href="/commercial-air-duct-cleaning/">Commercial</a> <a href="/air-duct-cleaning-cost-houston/">Pricing</a> <a href="/about/">About</a> <a href="/contact/">Contact</a></nav></header><main><p>${esc(site.area)}</p><h1>${esc(page.h1)}</h1><p>${esc(page.answer)}</p>${page.badge?`<p><strong>${esc(page.badge)}</strong></p>`:''}<p>${esc(site.usp)}</p><p><a href="https://wa.me/16089250728">WhatsApp Now</a> <a href="#quote">60-Sec Quote</a></p><p>Nationwide / WhatsApp Dispatch Line: <a href="tel:+16089250728">(608) 925-0728</a> · ${esc(site.tagline)}</p>${page.heroImg?`<img src="${page.heroImg}" alt="${esc(page.heroAlt)}" width="1118" height="896">`:''}${sections}${faqs?`<section><h2>Frequently Asked Questions</h2>${faqs}</section>`:''}<p>${esc(site.nadca)}</p></main><footer><p>Apex Duct Cleaning — ${esc(site.tagline)}</p><p>${esc(site.area)}</p><p>Nationwide / WhatsApp Dispatch Line: (608) 925-0728</p><p>${esc(site.hours)}</p></footer>`;
}
for(const page of data.pages){
  const url='https://apexductcleaning.com'+page.route;
  let html=template
    .replace(/<title>.*?<\/title>/,`<title>${esc(page.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${esc(page.meta)}">`)
    .replace(/<meta property="og:title"[^>]*>/,`<meta property="og:title" content="${esc(page.title)}">`)
    .replace(/<meta property="og:description"[^>]*>/,`<meta property="og:description" content="${esc(page.meta)}">`)
    .replace(/<meta property="og:url"[^>]*>/,`<meta property="og:url" content="${url}">`)
    .replace(/<meta property="og:image"[^>]*>/,`<meta property="og:image" content="https://apexductcleaning.com${page.heroImg||'/images/apex-branded-truck-houston.webp'}">`)
    .replace(/<link rel="preload" href="https:\/\/q3zyn4woatazi[^>]*>\n?/,'')
    .replace('</head>',`<link rel="canonical" href="${url}">\n<script type="application/ld+json">${schema(page)}</script>\n</head>`)
    .replace('<div id="root"></div>',`<div id="root">${body(page)}</div>`);
  const out = page.route==='/' ? path.join(dist,'index.html') : path.join(dist,page.route,'index.html');
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out,html);
  console.log('prerendered',page.route,html.length,'bytes');
}
// 404 page (real static file; Netlify serves with 404 status)
const nf = data.pages[0];
let html404 = template.replace(/<title>.*?<\/title>/,'<title>Page Not Found | Apex Duct Cleaning</title>')
  .replace('</head>','<meta name="robots" content="noindex">\n</head>')
  .replace('<div id="root"></div>',`<div id="root"><main><h1>Page Not Found</h1><p>The page you are looking for does not exist. Try <a href="/air-duct-cleaning-houston/">air duct cleaning in Houston</a>, <a href="/air-duct-cleaning-cost-houston/">pricing</a> or <a href="/contact/">contact us</a>.</p><p>Nationwide / WhatsApp Dispatch Line: <a href="tel:+16089250728">(608) 925-0728</a></p></main></div>`);
fs.writeFileSync(path.join(dist,'404.html'),html404);
console.log('prerendered /404.html');
