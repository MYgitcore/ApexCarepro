import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const data = JSON.parse(fs.readFileSync(path.join(root,'src/content/pages.json'),'utf8'));
const dist = path.join(root,'dist');
const template = fs.readFileSync(path.join(dist,'index.html'),'utf8');
const esc = (s='') => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const site = data.site;
const CRUMBS={'/services/':{label:'Services'},'/air-duct-cleaning-houston/':{label:'Air Duct Cleaning',parent:1},'/dryer-vent-cleaning-houston/':{label:'Dryer Vent Cleaning',parent:1},'/hvac-restoration-houston/':{label:'HVAC Restoration',parent:1},'/coil-cleaning-houston/':{label:'Coil Cleaning & Maintenance',parent:1},'/indoor-air-quality-testing-houston/':{label:'Indoor Air Quality Testing',parent:1},'/commercial-air-duct-cleaning/':{label:'Commercial Air Duct Cleaning',parent:1},'/air-duct-cleaning-cost-houston/':{label:'Air Duct Cleaning Cost',parent:1},'/about/':{label:'About'},'/contact/':{label:'Contact'},'/privacy/':{label:'Privacy Policy'},'/terms/':{label:'Terms of Service'}};
const PRICE_BADGES={'/air-duct-cleaning-houston/':'Starting at $199 • Pay After Job Done','/dryer-vent-cleaning-houston/':'Starting at $129 • Pay After Job Done','/coil-cleaning-houston/':'Starting at $199 • Pay After Job Done','/indoor-air-quality-testing-houston/':'Starting at $249 • Pay After Job Done','/hvac-restoration-houston/':'Starting at $499 • Pay After Job Done','/commercial-air-duct-cleaning/':'Free Written Quote • Pay After Job Done','/air-duct-cleaning-cost-houston/':'Starting at $199 • Pay After Job Done'};
const NO640=['/images/technician-outdoor-ac-units.webp','/images/hvac-furnace-air-handler-service.webp','/images/duct-brush-cleaning-closeup.webp'];
const srcset=(img,w)=>NO640.includes(img)?'':` srcset="${img.replace('.webp','-640.webp')} 640w, ${img} ${w}w"`;
function breadcrumb(page){ const c=CRUMBS[page.route]; if(!c) return ''; return `<nav aria-label="Breadcrumb" class="crumbs"><ol><li><a href="/">Home</a></li>${c.parent?'<li><span aria-hidden="true">›</span><a href="/services/">Services</a></li>':''}<li><span aria-hidden="true">›</span><span aria-current="page">${esc(c.label)}</span></li></ol></nav>`; }
function schema(page){
  const url = 'https://apexductcleaning.com' + page.route;
  const graph = [
    {"@type":"HVACBusiness","@id":"https://apexductcleaning.com/#business","name":"Apex Duct Cleaning","url":"https://apexductcleaning.com/","logo":"https://apexductcleaning.com/images/apex-logo.webp","image":"https://apexductcleaning.com/images/apex-branded-truck-houston.webp","slogan":site.tagline,"telephone":"+1-346-458-0862","email":site.email,"priceRange":"$$","hasOfferCatalog":{"@type":"OfferCatalog","name":"Apex Duct Cleaning Services","itemListElement":[{"@type":"Offer","itemOffered":{"@type":"Service","name":"Air Duct Cleaning"},"priceSpecification":{"@type":"PriceSpecification","priceCurrency":"USD","minPrice":199,"description":"Basic small-zone starting $199; typical Houston 1-system full cleaning $399-$699, written quote first, pay after job done."}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Dryer Vent Cleaning"},"priceSpecification":{"@type":"PriceSpecification","priceCurrency":"USD","minPrice":129}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Coil Cleaning & Maintenance"},"priceSpecification":{"@type":"PriceSpecification","priceCurrency":"USD","minPrice":199}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Indoor Air Quality Testing"},"priceSpecification":{"@type":"PriceSpecification","priceCurrency":"USD","minPrice":249}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"HVAC Restoration"},"priceSpecification":{"@type":"PriceSpecification","priceCurrency":"USD","minPrice":499,"description":"HVAC restoration starting at $499, written scope first, pay after job done."}}]},"areaServed":[{"@type":"City","name":"Houston","addressRegion":"TX"}],"address":{"@type":"PostalAddress","addressLocality":"Houston","addressRegion":"TX","addressCountry":"US"},"sameAs":["https://facebook.com/apexductcleaningusa"],"contactPoint":{"@type":"ContactPoint","telephone":"+1-608-925-0728","contactType":"customer service","areaServed":"US","availableLanguage":["en"]}},
  ];
  if(page.faqs && page.faqs.length) graph.push({"@type":"FAQPage","mainEntity":page.faqs.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))});
  if(page.route!=='/'){ const c=CRUMBS[page.route]||{label:page.h1}; const items=[{"@type":"ListItem","position":1,"name":"Home","item":"https://apexductcleaning.com/"}]; if(c.parent) items.push({"@type":"ListItem","position":2,"name":"Services","item":"https://apexductcleaning.com/services/"}); items.push({"@type":"ListItem","position":items.length+1,"name":c.label,"item":url}); graph.push({"@type":"BreadcrumbList","itemListElement":items}); }
  if(page.service){ const s={"@type":"Service","name":page.h1,"serviceType":page.service,"provider":{"@id":"https://apexductcleaning.com/#business"},"areaServed":{"@type":"City","name":"Houston","addressRegion":"TX"},"url":url,"description":page.answer}; s.offers=page.price?{"@type":"Offer","priceCurrency":"USD","price":page.price,"description":"Starting price; written quote before work, pay after job done."}:{"@type":"Offer","priceCurrency":"USD","description":"Written Quote After Inspection; pay after job done, no upfront payment."}; graph.push(s); }
  return JSON.stringify({"@context":"https://schema.org","@graph":graph});
}
const CSS = `<style>
*{box-sizing:border-box}body{margin:0;font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#0f172a;background:#fff;-webkit-font-smoothing:antialiased}
a{text-decoration:none}.wrap{max-width:1280px;margin:0 auto;padding:0 16px}
.hdr{position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(255,255,255,.9);backdrop-filter:blur(8px);box-shadow:0 1px 3px rgba(15,23,42,.08)}
.hdr-in{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 16px;max-width:1280px;margin:0 auto}
.logo{display:flex;align-items:center;gap:10px;color:#0B2545;font-weight:900;text-transform:uppercase;letter-spacing:-.02em;line-height:1}
.logo img{height:56px;width:56px;object-fit:contain}.logo small{display:block;font-size:9px;letter-spacing:.35em;margin-top:3px}.logo b{color:#0052CC}
.nav{display:flex;gap:26px;align-items:center;font-size:14px;font-weight:500}.nav a{color:#475569}.nav a:hover{color:#2563eb}
.pillbtn{background:#2563eb;color:#fff!important;padding:10px 20px;border-radius:999px;font-weight:600}
.phone{color:#1e293b!important;font-weight:700;border-left:1px solid #e2e8f0;padding-left:22px}
.hero{background:linear-gradient(135deg,#eff6ff,#fff 55%,#EBF3FA);padding:128px 0 72px}
.hero-grid{display:grid;grid-template-columns:55% 45%;gap:44px;align-items:center}
.badge{display:inline-flex;gap:8px;padding:8px 16px;background:#dbeafe;color:#1d4ed8;border-radius:999px;font-size:14px;font-weight:700}
h1{font-size:clamp(2.35rem,5vw,3.75rem);line-height:1.08;letter-spacing:-.02em;font-weight:800;margin:22px 0 0}
.sub{font-size:20px;color:#475569;line-height:1.6;max-width:36rem;margin:20px 0 0}
.trust{display:flex;flex-wrap:wrap;gap:8px 20px;margin:20px 0 0;padding:0;list-style:none;font-size:14px;font-weight:600;color:#334155}
.trust li:before{content:"✓ ";color:#2563eb;font-weight:800}
.ctas{display:flex;gap:14px;flex-wrap:wrap;margin-top:28px}
.btn1{background:#2563eb;color:#fff;padding:16px 32px;border-radius:999px;font-size:18px;font-weight:700;box-shadow:0 10px 24px rgba(37,99,235,.28)}
.btn2{background:#fff;color:#0f172a;border:1px solid #e2e8f0;padding:16px 32px;border-radius:999px;font-size:18px;font-weight:700}
.crumbs{margin-bottom:18px}.crumbs ol{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;font-size:14px;font-weight:600;color:#64748b}.crumbs li{display:flex;align-items:center;gap:6px}.crumbs a{color:#64748b}.crumbs a:hover{color:#2563eb}.crumbs [aria-current]{color:#2563eb}
.nav a.active{background:#eff6ff;color:#2563eb;font-weight:600;border-radius:999px;padding:6px 12px}
.pbadge{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}.pbadge .main{background:#2563eb;color:#fff;border-radius:999px;padding:6px 14px;font-size:14px;font-weight:700}.pbadge .slots{background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;border-radius:999px;padding:6px 12px;font-size:12px;font-weight:700}
.dispatch{font-size:14px;color:#64748b;font-weight:500;margin-top:20px}.dispatch a{color:#1e293b;font-weight:700}
.hero-img{position:relative}.hero-img img{width:100%;aspect-ratio:5/4;object-fit:cover;border-radius:24px;border:8px solid #fff;box-shadow:0 25px 50px rgba(11,37,69,.22)}
.float{position:absolute;left:20px;bottom:-18px;background:#fff;border:1px solid #f1f5f9;border-radius:16px;box-shadow:0 20px 40px rgba(11,37,69,.16);padding:12px 20px;display:flex;gap:12px;align-items:center}
.float b{font-size:24px;color:#2563eb}.float span{font-size:14px;font-weight:700;line-height:1.25}.float small{color:#64748b;font-weight:600}
.sec{padding:72px 0}.alt{background:#F4F8FE}.eyebrow{color:#2563eb;font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:14px}
.answer{font-size:20px;color:#475569;line-height:1.65;max-width:48rem;margin:16px 0 0}
.cards{display:grid;grid-template-columns:1fr 420px;gap:44px;align-items:start}
.card{background:#fff;border:1px solid #f1f5f9;border-radius:32px;box-shadow:0 2px 10px rgba(11,37,69,.05);padding:36px;margin-bottom:28px}
.card h2{font-size:30px;letter-spacing:-.02em;margin:10px 0 0}.card p{font-size:18px;color:#475569;line-height:1.65}
.card img{width:100%;aspect-ratio:5/3;object-fit:cover;border-radius:24px;border:4px solid #fff;box-shadow:0 12px 28px rgba(11,37,69,.14);margin-top:20px}
details{background:#F4F8FE;border:1px solid #f1f5f9;border-radius:24px;padding:18px 24px;margin-top:12px}
summary{font-weight:700;cursor:pointer}details p{font-size:16px}
.quote{background:#fff;border:1px solid #f1f5f9;border-radius:32px;box-shadow:0 24px 48px rgba(11,37,69,.12);padding:30px}
.quote h2{margin:0;font-size:24px}.quote p{color:#475569;line-height:1.6}
.cover{background:#0B2545;border-radius:40px;padding:52px 28px;text-align:center;color:#fff;box-shadow:0 25px 50px rgba(11,37,69,.25)}
.cover h2{font-size:clamp(1.8rem,4vw,3rem);margin:14px 0 0;letter-spacing:-.02em}
.city{display:inline-block;margin:4px;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);font-size:14px;font-weight:600}
.overview{display:grid;grid-template-columns:7fr 5fr;gap:40px;align-items:center}
.trustcard{background:linear-gradient(135deg,#F4F8FE,#fff);border:1px solid #dbeafe;border-radius:32px;padding:30px;box-shadow:0 20px 40px rgba(11,37,69,.06)}
.trustcard li{margin:14px 0;color:#334155;line-height:1.55}.trustcard ul{margin:10px 0 0;padding-left:20px}
aside.sticky{position:sticky;top:96px;align-self:start}
.faqwrap{max-width:48rem;margin:0 auto}.center{text-align:center}
.explore{max-width:72rem;margin:0 auto;text-align:center}.explore ul{list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:36px;text-align:left}
.explore li a{display:block;background:#fff;border:1px solid #dbeafe;border-radius:24px;padding:20px;font-weight:700;color:#1d4ed8}
.ba{display:grid;grid-template-columns:1fr 1fr;gap:36px;max-width:72rem;margin:44px auto 0}.ba figure{margin:0}.ba .pair{display:grid;grid-template-columns:1fr 1fr;border-radius:28px;overflow:hidden;border:4px solid #fff;box-shadow:0 24px 48px rgba(11,37,69,.16)}
.ba img{width:100%;height:100%;aspect-ratio:4/3;object-fit:cover;object-position:center;display:block}.ba figcaption{text-align:center;margin-top:18px;color:#475569}.ba figcaption b{display:block;color:#0f172a;font-size:20px;margin-bottom:4px}
.ba-wide{max-width:72rem;margin:44px auto 0}.ba-wide figure{margin:0}.ba-wide .pair{display:grid;grid-template-columns:1fr 1fr;border-radius:28px;overflow:hidden;border:4px solid #fff;box-shadow:0 24px 48px rgba(11,37,69,.16)}.ba-wide img{width:100%;height:100%;aspect-ratio:21/9;object-fit:cover;object-position:center;display:block}.ba-wide figcaption{text-align:center;margin-top:18px;color:#475569}.ba-wide figcaption b{display:block;color:#0f172a;font-size:20px;margin-bottom:4px}@media(max-width:640px){.ba-wide img{aspect-ratio:16/10}}
.svcgrid{display:grid;grid-template-columns:1fr 1fr;gap:28px;max-width:72rem;margin:0 auto}
.svc{display:flex;background:#fff;border:1px solid #f1f5f9;border-radius:32px;overflow:hidden;box-shadow:0 2px 10px rgba(11,37,69,.05)}
.svc img{width:40%;object-fit:cover}.svc .svc-body{padding:26px}.svc h2{font-size:24px;margin:8px 0}.svc p{color:#475569;line-height:1.6}
.svc .price{color:#2563eb;font-weight:800}.svc ul{list-style:none;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px;color:#334155;font-size:14px;font-weight:600}
.svc ul li:before{content:"✓ ";color:#2563eb;font-weight:800}
.book{display:inline-block;background:#0B2545;color:#fff!important;padding:13px 24px;border-radius:999px;font-weight:700;margin-top:14px}
.pricegrid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:22px}
.pricecard{background:#F4F8FE;border:1px solid #dbeafe;border-radius:24px;padding:22px}.pricecard .amt{font-size:36px;font-weight:800;color:#2563eb}
.qbadge{display:inline-block;background:#2563eb;color:#fff;border-radius:999px;padding:4px 12px;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
@media(max-width:900px){.overview,.ba,.svcgrid,.pricegrid{grid-template-columns:1fr}.explore ul{grid-template-columns:1fr}.svc{flex-direction:column}.svc img{width:100%;height:220px}aside.sticky{position:static}}
.ftr{background:#EBF3FA;border-top:4px solid #2196F3;padding:52px 0 36px;color:#334155}
.ftr-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:36px}.ftr h3{color:#0B2545;margin:0 0 14px}
.ftr .logo img{height:72px;width:72px;object-fit:contain}.ftr a{color:#334155;font-weight:600;display:block;margin:8px 0}.ftr p{line-height:1.65}

.why{padding:80px 0 16px;border-top:1px solid #e2e8f0;text-align:center}
.why h2{font-size:clamp(2rem,4vw,3rem);font-weight:800;color:#0B2545;letter-spacing:-.02em;margin:0}
.why .why-sub{font-size:20px;color:#475569;line-height:1.6;max-width:44rem;margin:16px auto 0}
.why-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;max-width:72rem;margin:52px auto 0}
.why-card{display:flex;flex-direction:column;align-items:center;text-align:center;padding:44px 24px;border-radius:32px;border:1px solid}
.why-card h3{font-size:23px;font-weight:800;color:#0B2545;line-height:1.3;margin:24px 0 0}
.why-card p{font-size:17px;color:#64748b;line-height:1.55;margin:8px 0 0}
.why-tile{width:72px;height:72px;border-radius:999px;display:flex;align-items:center;justify-content:center}
.why-tile svg{width:32px;height:32px}
@media(max-width:1024px){.why-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.why-grid{grid-template-columns:1fr}.why{padding:56px 0 8px}}
@media(max-width:1100px){.nav{display:none}}
@media(max-width:860px){.hero{padding:104px 0 52px}.hero-grid,.cards{grid-template-columns:1fr}.ftr-grid{grid-template-columns:1fr 1fr}.sec{padding:52px 0}.card{padding:26px}.ctas a{flex:1;text-align:center}}
</style>`;
function header(page){ const svc=page&&CRUMBS[page.route]&&CRUMBS[page.route].parent;
  return `<header class="hdr"><div class="hdr-in"><a class="logo" href="/"><picture><source srcset="/images/apex-logo.webp" type="image/webp"><img src="/images/apex-logo.png" alt="Apex Duct Cleaning" width="500" height="500"></picture><span><span>APEX <b>DUCT</b></span><small>CLEANING</small></span></a><nav class="nav"><a href="/">Home</a><a href="/services/"${svc?' class="active" aria-current="true"':''}>Services</a><a href="/air-duct-cleaning-cost-houston/">Pricing</a><a href="/about/">About</a><a href="/contact/">Contact</a><a class="pillbtn" href="/contact/#quote-form">Free Estimate</a><a class="phone" href="tel:+13464580862">(346) 458-0862</a></nav></div></header>`;
}
function footer(){
  return `<footer class="ftr"><div class="wrap"><div class="ftr-grid"><div><a class="logo" href="/" aria-label="Apex Duct Cleaning home"><picture><source srcset="/images/apex-logo.webp" type="image/webp"><img src="/images/apex-logo.png" alt="Apex Duct Cleaning" width="500" height="500" loading="lazy"></picture><span><span>APEX <b>DUCT</b></span><small>CLEANING</small></span></a><p><strong style="color:#0B2545">Apex Duct Cleaning</strong><br>${esc(site.tagline)}</p><p>Pay After Job Done, No Upfront Payment, Transparent Written Scope &amp; Fast WhatsApp Booking.</p></div><div><h3>Quick Links</h3><a href="/">Home</a><a href="/about/">About Us</a><a href="/air-duct-cleaning-cost-houston/">Pricing</a><a href="/contact/">Contact Us</a></div><div><h3>Services</h3><a href="/air-duct-cleaning-houston/">Air Duct Cleaning</a><a href="/dryer-vent-cleaning-houston/">Dryer Vent Cleaning</a><a href="/commercial-air-duct-cleaning/">Commercial Cleaning</a><a href="/air-duct-cleaning-cost-houston/">Cost &amp; Pricing</a></div><div><h3>Contact Info</h3><p>${esc(site.area)}</p><p>Call (Houston / USA): <a href="tel:+13464580862">(346) 458-0862</a><br>WhatsApp Dispatch: <a href="https://wa.me/16089250728">(608) 925-0728</a></p><p><a href="mailto:info@apexductcleaning.com">info@apexductcleaning.com</a></p><p><strong>${esc(site.hours)}</strong></p></div></div><p style="margin-top:32px;font-size:14px">© Apex Duct Cleaning. All rights reserved. · <a style="display:inline" href="/privacy/">Privacy Policy</a> · <a style="display:inline" href="/terms/">Terms of Service</a></p></div></footer>`;
}

function whyChooseUs(){
  const cards=[
    {t:'NADCA (ACR) Standards',s:'Industry Standard',bg:'#eff6ff',bd:'#dbeafe',tile:'#dbeafe',fg:'#2563eb',icon:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'},
    {t:'Written Scope First',s:'No Surprise Charges',bg:'#f0f9ff',bd:'#e0f2fe',tile:'#e0f2fe',fg:'#0284c7',icon:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'},
    {t:'Clean &amp; Professional',s:'Pay After Job Done',bg:'#fffbeb',bd:'#fef3c7',tile:'#fef3c7',fg:'#f59e0b',icon:'<path fill="currentColor" stroke="none" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>'},
    {t:'No Hidden Charges',s:'Pay After Job Done',bg:'#f0fdf4',bd:'#dcfce7',tile:'#dcfce7',fg:'#16a34a',icon:'<path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z"/><path d="m9 11.5 2 2 4-4"/>'},
  ];
  return `<section class="sec"><div class="wrap"><div class="why"><h2>Why Choose Us?</h2><p class="why-sub">Professional service, written scope and pay-after-job-done peace of mind</p><div class="why-grid">${cards.map(c=>`<div class="why-card" style="background:${c.bg};border-color:${c.bd}"><div class="why-tile" style="background:${c.tile};color:${c.fg}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c.icon}</svg></div><h3>${c.t}</h3><p>${c.s}</p></div>`).join('')}</div></div></div></section>`;
}

function trustCard(page){ const first=page&&page.route!=='/'?(page.price?`<strong>$${page.price} Starting.</strong> Exact scope and price confirmed in writing before work starts.`:'<strong>Free Written Quote.</strong> Exact scope and price confirmed in writing before work starts.'):'<strong>$199 Starting.</strong> Basic small-zone air duct cleaning, typical full cleaning quoted in writing.';
  return `<div class="trustcard"><span class="eyebrow">Why Homeowners Book Apex</span><ul><li>${first}</li><li><strong>Pay After Job Done.</strong> No upfront payment.</li><li><strong>Written Scope First.</strong> Price and inclusions confirmed before work.</li><li><strong>Houston &amp; Nationwide Partner Coverage.</strong> Houston first, partner cities across the USA.</li></ul></div>`;
}
function beforeAfter(){
  const pair=(t,c,b,a,ba,aa)=>`<figure><div class="pair"><img src="${b}" alt="${ba}" width="1184" height="864" loading="lazy"><img src="${a}" alt="${aa}" width="1184" height="864" loading="lazy"></div><figcaption><b>${t}</b>${c}</figcaption></figure>`;
  const wide=`<div class="ba-wide"><figure><div class="pair"><img src="/images/duct-before-cleaning-heavy-dust.webp" srcset="/images/duct-before-cleaning-heavy-dust-640.webp 640w, /images/duct-before-cleaning-heavy-dust.webp 982w" sizes="(min-width:1152px) 576px, 50vw" alt="Rectangular air duct interior coated in thick gray dust buildup before cleaning" width="982" height="424" loading="lazy"><img src="/images/duct-after-cleaning-clean-interior.webp" srcset="/images/duct-after-cleaning-clean-interior-640.webp 640w, /images/duct-after-cleaning-clean-interior.webp 982w" sizes="(min-width:1152px) 576px, 50vw" alt="Rectangular air duct interior clean and clear after professional duct cleaning" width="982" height="424" loading="lazy"></div><figcaption><b>Inside a Real Air Duct</b>Thick dust buildup cleared from a rectangular duct</figcaption></figure></div>`;
  return `<section class="sec"><div class="wrap"><div class="center"><span class="eyebrow">See the Difference</span><h2 style="font-size:clamp(2rem,4vw,3rem);margin:14px 0 0;letter-spacing:-.02em">Transform Your Air Quality</h2><p class="answer" style="margin-left:auto;margin-right:auto">Professional cleaning removes years of hidden buildup, with a written scope first and payment after the job is done.</p></div>${wide}<div class="ba">${pair('Air Duct Cleaning','Removing years of dust and debris buildup','/images/air-duct-before-cleaning.webp','/images/air-duct-after-cleaning.webp','Dirty air duct interior before cleaning','Clean air duct interior after cleaning')}${pair('Dryer Vent Cleaning','Clearing lint buildup for safer, faster drying','/images/dryer-vent-before-cleaning.webp','/images/dryer-vent-after-cleaning.webp','Dryer vent clogged with lint before cleaning','Dryer vent clear after cleaning')}</div></div></section>`;
}
function servicesGrid(){
  const svcs=[
    ['Air Duct Cleaning','From $199','/air-duct-cleaning-houston/','/images/apex-technician-ceiling-vent-cleaning-houston.webp','Apex technician cleaning a ceiling air vent','Deep removal of dust, debris and buildup from vents and ductwork.',['Improved Air Quality','Energy Efficiency','Reduced Dust','Pay After Job Done']],
    ['Dryer Vent Cleaning','From $129','/dryer-vent-cleaning-houston/','/images/dryer-vent-before-cleaning.webp','Dryer vent clogged with lint before cleaning','Lint removal through the full vent run for safer, faster drying.',['Fire-Risk Reduction','Faster Drying','Lower Energy Bills','Pay After Job Done']],
    ['HVAC Restoration','From $499','/hvac-restoration-houston/','/images/attic-air-handler-duct-restoration.webp','Attic air handler and insulated ductwork during HVAC restoration','Air handler, blower and duct restoration scoped after inspection.',['System Performance','Written Scope First','Cost Control','Pay After Job Done']],
    ['Coil Cleaning & Maintenance','From $199','/coil-cleaning-houston/','/images/coil-spray-wash-cleaning.webp','Technician spray washing a dirty condenser coil','Evaporator and condenser coil cleaning for better cooling.',['Better Cooling','Lower Energy Bills','Compressor Protection','Pay After Job Done']],
    ['Indoor Air Quality Testing','From $249','/indoor-air-quality-testing-houston/','/images/iaq-technician-vent-testing.webp','Apex technician testing air at a ceiling vent','Testing with clear written findings before you decide.',['Written Findings','Pollutant Checks','Humidity Review','Expert Guidance']],
    ['Commercial Air Duct Cleaning','Written Quote After Inspection','/commercial-air-duct-cleaning/','/images/apex-branded-truck-houston.webp','Apex branded service truck','Apartments, hotels, clinics and laundromats, scoped per site.',['Written Site Scope','Flexible Scheduling','Completion Photos','Pay After Completion']],
  ];
  return `<section class="sec alt"><div class="wrap"><div class="svcgrid">${svcs.map(v=>`<article class="svc"><img src="${v[3]}" alt="${v[4]}" width="900" height="720" loading="lazy"><div class="svc-body"><span class="price">${v[1]}</span><h2>${v[0]}</h2><p>${v[5]}</p><ul>${v[6].map(b=>`<li>${b}</li>`).join('')}</ul><a class="book" href="${v[2]}">Book Now →</a></div></article>`).join('')}</div></div></section>`;
}
function priceCards(){
  const cards=[['Air Duct Cleaning','$199','basic small-zone starting','Typical Houston 1-system full cleaning $399 to $699.'],['Dryer Vent Cleaning','$129','ground-floor starting','Upper-floor or roof runs quoted after inspection.'],['Coil Cleaning & Maintenance','$199','starting','Scoped in writing before work starts.'],['Indoor Air Quality Testing','$249','starting','Clear written findings before you decide.'],['HVAC Restoration','$499','starting','Air handler, blower and duct restoration scoped in writing.']];
  return `<div class="pricegrid">${cards.map(c=>`<div class="pricecard"><span class="qbadge">Written Quote Before Work</span><h3>${c[0]}</h3><p><span class="amt">${c[1]}</span> ${c[2]}</p><p>${c[3]}</p><p><strong>Written scope first. Pay After Job Done.</strong></p></div>`).join('')}</div><p>Sanitizing, vent repair, pest removal and guards: Written Quote After Inspection.</p>`;
}
function faqExplore(page){
  const faqs=(page.faqs||[]).map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
  const links=page.route==='/'?[['/services/','All Apex services'],['/air-duct-cleaning-houston/','Air duct cleaning in Houston'],['/dryer-vent-cleaning-houston/','Dryer vent cleaning in Houston'],['/air-duct-cleaning-cost-houston/','Air duct cleaning cost in Houston'],['/commercial-air-duct-cleaning/','Commercial air duct cleaning'],['/contact/','Contact Apex Duct Cleaning']]:[['/services/','All Apex services'],['/air-duct-cleaning-houston/','Air duct cleaning in Houston'],['/dryer-vent-cleaning-houston/','Dryer vent cleaning in Houston'],['/air-duct-cleaning-cost-houston/','Air duct cleaning cost in Houston'],['/hvac-restoration-houston/','HVAC restoration in Houston'],['/coil-cleaning-houston/','Coil cleaning in Houston'],['/indoor-air-quality-testing-houston/','Indoor air quality testing in Houston'],['/commercial-air-duct-cleaning/','Commercial air duct cleaning'],['/contact/','Contact Apex Duct Cleaning']];
  return `${faqs?`<section class="sec"><div class="wrap"><div class="faqwrap"><div class="center"><span class="eyebrow">Questions</span><h2 style="font-size:clamp(1.8rem,4vw,2.6rem);margin:12px 0 24px">Frequently Asked Questions</h2></div>${faqs}</div></div></section>`:''}<section class="sec alt"><div class="wrap"><nav class="explore" aria-label="Related pages"><span class="eyebrow">Keep Exploring</span><h2 style="font-size:clamp(1.8rem,4vw,2.6rem);margin:12px 0 0">Explore Apex Services</h2><ul>${links.map(l=>`<li><a href="${l[0]}">${l[1]} →</a></li>`).join('')}</ul></nav></div></section>`;
}
function teamHighlights(){
  const cards=[
    ['11+ Years of Technician Experience','Vetted, certified USA partner technicians with 11+ years of hands-on HVAC and air duct cleaning experience.','<path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z"/><path d="m9 11.5 2 2 4-4"/>'],
    ['1,400+ Happy Clients Served','Homeowners and businesses served with written scope first and payment after the job is done.','<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'],
    ['Nationwide USA Service Coverage','Houston, TX anchor plus partner coverage across the United States. WhatsApp your ZIP to check availability.','<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'],
  ];
  return `<article class="card"><span class="eyebrow">Our Team</span><h2>Experience You Can Trust</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;margin-top:20px">${cards.map(c=>`<div style="border:1px solid #dbeafe;background:#F4F8FE;border-radius:24px;padding:22px"><span style="display:flex;width:48px;height:48px;align-items:center;justify-content:center;border-radius:999px;background:#dbeafe;color:#2563eb"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c[2]}</svg></span><h3 style="margin:14px 0 8px">${c[0]}</h3><p style="margin:0;font-size:14px">${c[1]}</p></div>`).join('')}</div></article>`;
}
function body(page){
  const sections = page.sections.map((s,i)=>`<article class="card"><span class="eyebrow">Step ${String(i+1).padStart(2,'0')}</span><h2>${esc(s.h2)}</h2>${page.route==='/air-duct-cleaning-cost-houston/'&&i===0?priceCards():`<p>${esc(s.body)}</p>`}${s.img?`<img src="${s.img}"${srcset(s.img,s.imgW||1184)} sizes="${s.imgSmall?'304px':'(max-width:1024px) 100vw, 760px'}" alt="${esc(s.alt)}" width="${s.imgW||1184}" height="${s.imgH||864}" loading="lazy"${s.imgSmall?' style="max-width:304px;height:auto"':s.imgContain?' style="height:auto;object-position:center"':''}>`:''}</article>`).join('\n');
  const faqs = (page.faqs||[]).map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n');
  const price = page.route==='/' ? '$199' : (page.price ? `$${page.price}` : 'Free Quote');
  const hero = page.heroImg ? `<section class="hero"><div class="wrap"><div class="hero-grid"><div>${page.route!=='/'?breadcrumb(page):''}${page.badge?`<span class="badge">${esc(page.badge)}</span>`:''}<h1>${esc(page.h1)}</h1><p class="sub">${esc(page.heroSub||page.answer)}</p><ul class="trust"><li>No Upfront Payment</li><li>Transparent Written Scope</li><li>Fast WhatsApp Booking</li></ul><div class="ctas"><a class="btn1" href="#quote">Request Service →</a><a class="btn2" href="https://wa.me/16089250728">WhatsApp Now</a></div><p class="dispatch">Call (Houston / USA): <a href="tel:+13464580862">(346) 458-0862</a> · WhatsApp Dispatch: <a href="https://wa.me/16089250728">(608) 925-0728</a> · ${esc(site.area)}</p></div><div class="hero-img"><img src="${page.heroImg}"${srcset(page.heroImg,page.heroW||1118)} sizes="(max-width:1024px) 100vw, 45vw" alt="${esc(page.heroAlt)}" width="${page.heroW||1118}" height="${page.heroH||896}" fetchpriority="high"><div class="float"><b>${price}</b><span>${page.route!=='/'&&!page.price?'Written Quote':'Starting Price'}<br><small>Pay After Job Done</small></span></div></div></div></div></section>` : '';
  const intro = page.heroImg ? `<section class="sec"><div class="wrap"><div class="overview"><div><span class="eyebrow">${page.route==='/'?'Air Duct Cleaning Houston':'Overview'}</span><p class="answer">${esc(page.answer)}</p><p class="answer" style="font-weight:600;color:#1e293b">${esc(site.usp)}</p></div>${trustCard(page)}</div></div></section>` : `<section class="hero"><div class="wrap">${breadcrumb(page)}<span class="eyebrow">Apex Duct Cleaning</span><h1>${esc(page.h1)}</h1><p class="sub">${esc(page.answer)}</p></div></section>`;
  return `${CSS}${header(page)}<main>${hero}${intro}${page.route==='/services/'?servicesGrid():''}${(page.route==='/'||page.route==='/services/')?beforeAfter():''}<section class="sec alt"><div class="wrap"><div class="cards"><div>${sections}${page.route==='/about/'?teamHighlights():''}</div><aside class="sticky"><div class="quote" id="quote">${PRICE_BADGES[page.route]?`<div class="pbadge"><span class="main">${PRICE_BADGES[page.route]}</span><span class="slots">Same-Week Slots Open</span></div>`:''}<h2>Get My 60-Second Quote</h2><p>Pay After Job Done, No Upfront Payment. Message us your ZIP code and service on WhatsApp for a transparent written quote.</p><p><a class="btn1" style="display:block;text-align:center" href="https://wa.me/16089250728?text=Hi%20Apex%20Duct%20Cleaning%2C%20I%20need%20a%20quote.%20My%20ZIP%20is%3A">WhatsApp Now</a></p><p>Call (Houston / USA): <a href="tel:+13464580862"><strong>(346) 458-0862</strong></a><br>WhatsApp Dispatch: <a href="https://wa.me/16089250728"><strong>(608) 925-0728</strong></a></p></div><p class="card" style="margin-top:20px;font-size:14px;color:#475569;line-height:1.65">${esc(site.nadca)}</p></aside></div></div></section>${faqExplore(page)}${page.route==='/contact/'?whyChooseUs():''}${page.route==='/'?`<section class="sec"><div class="wrap"><div class="cover"><span class="eyebrow" style="color:#7dd3fc">Service Area</span><h2>Serving Houston, TX &amp; Nationwide USA Partner Cities</h2><p style="margin:26px auto;max-width:44rem">${['Houston','Katy','Cypress','Sugar Land','Pearland','The Woodlands','Pasadena','Humble','Dallas','Austin','Atlanta'].map(c=>`<span class="city">${c}</span>`).join('')}</p><a class="btn1" href="https://wa.me/16089250728">WhatsApp: (608) 925-0728</a></div></div></section>`:''}</main>${footer()}`;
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
    .replace('</head>',`${page.heroImg?`<link rel="preload" as="image" href="${page.heroImg}"${NO640.includes(page.heroImg)?'':` imagesrcset="${page.heroImg.replace('.webp','-640.webp')} 640w, ${page.heroImg} ${page.heroW||1118}w" imagesizes="(max-width:1024px) 100vw, 45vw"`} fetchpriority="high">\n`:''}<link rel="canonical" href="${url}">\n<script type="application/ld+json">${schema(page)}</script>\n</head>`)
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
  .replace('<div id="root"></div>',`<div id="root">${CSS}${header()}<main><section class="hero"><div class="wrap"><h1>Page Not Found</h1><p>The page you are looking for does not exist. Try <a href="/air-duct-cleaning-houston/">air duct cleaning in Houston</a>, <a href="/air-duct-cleaning-cost-houston/">pricing</a> or <a href="/contact/">contact us</a>.</p><p>Call (Houston / USA): <a href="tel:+13464580862">(346) 458-0862</a> · WhatsApp Dispatch: <a href="https://wa.me/16089250728">(608) 925-0728</a></p></div></section></main>${footer()}</div>`);
fs.writeFileSync(path.join(dist,'404.html'),html404);
console.log('prerendered /404.html');
