import { Link } from 'react-router-dom';
import {
  Shield, CheckCircle, CheckCircle2, ArrowRight, Wind, Sparkles,
  Building2, Camera, ClipboardCheck, BadgeDollarSign, MessageCircle, ChevronDown, MapPin,
} from 'lucide-react';
import data from '../content/pages.json';
import QuoteForm from './QuoteForm';
import Breadcrumbs from './Breadcrumbs';
import BeforeAfter from './BeforeAfter';

type Page = (typeof data.pages)[number] & { heroSub?: string };

const WA = 'https://wa.me/16089250728?text=Hi%20Apex%20Duct%20Cleaning%2C%20I%20need%20a%20quote.%20My%20ZIP%20is%3A';

const serviceCards = [
  {
    title: 'Air Duct Cleaning', price: 'From $199', path: '/air-duct-cleaning-houston/', icon: Wind,
    image: '/images/apex-technician-ceiling-vent-cleaning-houston.webp',
    alt: 'Apex technician cleaning a ceiling air vent in a Houston home',
    desc: 'Deep removal of dust and debris from vents and ductwork for cleaner airflow.',
    benefits: ['Improved Air Quality', 'Written Quote First', 'Pay After Job Done'],
  },
  {
    title: 'Dryer Vent Cleaning', price: 'From $129', path: '/dryer-vent-cleaning-houston/', icon: Sparkles,
    image: '/images/apex-technician-vacuum-equipment.webp',
    alt: 'Apex technician with professional vacuum equipment',
    desc: 'High-pressure lint removal to help your dryer run safer and faster.',
    benefits: ['Fire-Risk Reduction', 'Faster Drying', 'Pay After Job Done'],
  },
  {
    title: 'Commercial Cleaning', price: 'Site Quote', path: '/commercial-air-duct-cleaning/', icon: Building2,
    image: '/images/apex-branded-truck-houston.webp',
    alt: 'Apex Duct Cleaning branded service truck in Houston, Texas',
    desc: 'Apartments, hotels, clinics and laundromats, scoped in writing, per site.',
    benefits: ['Written Scope', 'Flexible Scheduling', 'Pay After Completion'],
  },
];

const process = [
  { title: 'Book on WhatsApp', desc: 'Send your ZIP and service. Fast, simple, no upfront payment.' },
  { title: 'Inspection & Photos', desc: 'Technician checks vents and system, documents the condition.' },
  { title: 'Written Quote', desc: 'Transparent scope and price confirmed before any work starts.' },
  { title: 'Clean, Then Pay', desc: 'Work completed first. You pay only after the job is done.' },
];

const whyUs = [
  { icon: BadgeDollarSign, title: 'Pay After Job Done', desc: 'No upfront payment. Transparent written scope before work begins.' },
  { icon: Camera, title: 'Real Job Photos', desc: 'Real Apex trucks, technicians and equipment, no stock-photo promises.' },
  { icon: ClipboardCheck, title: 'Written Scope', desc: 'What is included, what is not, and the price, confirmed in writing.' },
  { icon: Shield, title: 'Industry Standards', desc: 'Services performed to NADCA (ACR) industry standards by vetted, certified technicians.' },
];

const priceBadges: Record<string, string> = {
  '/air-duct-cleaning-houston/': 'Starting at $199 • Pay After Job Done',
  '/dryer-vent-cleaning-houston/': 'Starting at $129 • Pay After Job Done',
  '/coil-cleaning-houston/': 'Starting at $199 • Pay After Job Done',
  '/indoor-air-quality-testing-houston/': 'Starting at $249 • Pay After Job Done',
  '/hvac-restoration-houston/': 'Starting at $499 • Pay After Job Done',
  '/commercial-air-duct-cleaning/': 'Free Written Quote • Pay After Job Done',
  '/air-duct-cleaning-cost-houston/': 'Starting at $199 • Pay After Job Done',
};

const cities = ['Houston', 'Katy', 'Cypress', 'Sugar Land', 'Pearland', 'The Woodlands', 'Pasadena', 'Humble', 'Dallas', 'Austin', 'Atlanta'];

function Eyebrow({ children }: { children: string }) {
  return <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">{children}</span>;
}

export default function MoneyPage({ route }: { route: string }) {
  const page = data.pages.find((p) => p.route === route) as Page;
  const site = data.site;
  const isHome = route === '/';
  const no640 = ['/images/technician-outdoor-ac-units.webp', '/images/hvac-furnace-air-handler-service.webp', '/images/duct-brush-cleaning-closeup.webp'];
  const srcSetFor = (img: string, w: number) => no640.includes(img) ? undefined : `${img.replace('.webp', '-640.webp')} 640w, ${img} ${w}w`;

  return (
    <div className="overflow-x-clip pb-24 lg:pb-0">
      {/* ── Hero (original main design system) ─────────────────────────── */}
      <section className="relative flex items-center pt-28 pb-14 lg:pt-36 lg:pb-24 bg-gradient-to-br from-blue-50 via-white to-[#EBF3FA]">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-12 items-center">
          <div
            className="fade-up flex flex-col gap-5 lg:gap-7">
            {!isHome && <Breadcrumbs route={route} />}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-bold w-fit">
              <Shield size={16} /><span>{page.badge}</span>
            </div>
            <h1 className="text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
              {page.h1}
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 leading-relaxed max-w-xl">{page.heroSub || page.answer}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-700">
              {['No Upfront Payment', 'Transparent Written Scope', 'Fast WhatsApp Booking'].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><CheckCircle className="text-blue-500 shrink-0" size={17} />{t}</li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a href="#quote"
                className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all hover:shadow-xl active:scale-95 flex items-center justify-center gap-2">
                Request Service <ArrowRight size={20} />
              </a>
              <a href={WA} target="_blank" rel="noopener noreferrer"
                className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-50 transition-all active:scale-95 flex items-center justify-center gap-2">
                <MessageCircle size={20} className="text-blue-600" /> WhatsApp Now
              </a>
            </div>
            <p className="text-sm text-slate-500 font-medium">
              Call (Houston / USA):{' '}
              <a href="tel:+13464580862" className="font-bold text-slate-800 hover:text-blue-600">(346) 458-0862</a>
              {' '}· WhatsApp Dispatch:{' '}
              <a href="https://wa.me/16089250728" target="_blank" rel="noopener noreferrer" className="font-bold text-slate-800 hover:text-blue-600">(608) 925-0728</a>
              {' '}· {site.area}
            </p>
          </div>

          <div
            className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img src={page.heroImg} srcSet={srcSetFor(page.heroImg, (page as any).heroW || 1118)} sizes="(max-width:1024px) 100vw, 45vw" alt={page.heroAlt} width={(page as any).heroW || 1118} height={(page as any).heroH || 896} fetchPriority="high"
                className="w-full aspect-[5/4] object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="absolute -bottom-5 left-5 z-20 bg-white rounded-2xl shadow-2xl shadow-blue-900/15 border border-slate-100 px-5 py-3.5 flex items-center gap-3">
              <span className="text-2xl font-extrabold text-blue-600">{isHome ? '$199' : (page as any).price ? `$${(page as any).price}` : 'Free Quote'}</span>
              <span className="text-sm font-bold text-slate-800 leading-tight">{!isHome && !(page as any).price ? 'Written Quote' : 'Starting Price'}<br /><span className="text-slate-500 font-semibold">Pay After Job Done</span></span>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-50 -z-10 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-sky-200 rounded-full blur-3xl opacity-50 -z-10 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Overview band: intro left, verified trust card right */}
      <section className="bg-white py-14 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>{isHome ? 'Air Duct Cleaning Houston' : 'Overview'}</Eyebrow>
              <p className="mt-4 text-lg leading-relaxed text-slate-600 lg:text-xl">{page.answer}</p>
              <p className="mt-4 font-semibold text-slate-800">{site.usp}</p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-[32px] border border-blue-100/70 bg-gradient-to-br from-[#F4F8FE] to-white p-7 shadow-xl shadow-blue-900/5 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Why Homeowners Book Apex</p>
                <ul className="mt-6 space-y-5">
                  {[
                    { icon: BadgeDollarSign, title: isHome ? '$199 Starting' : ((page as any).price ? `$${(page as any).price} Starting` : 'Free Written Quote'), desc: isHome ? 'Basic small-zone air duct cleaning, typical full cleaning quoted in writing.' : 'Exact scope and price confirmed in writing before work starts.' },
                    { icon: Shield, title: 'Pay After Job Done', desc: 'No upfront payment. You pay when the scoped work is complete.' },
                    { icon: ClipboardCheck, title: 'Written Scope First', desc: 'Price, inclusions and exclusions confirmed before work starts.' },
                    { icon: MapPin, title: 'Houston & Nationwide Partner Coverage', desc: 'Houston first, with partner cities across the USA.' },
                  ].map((t) => (
                    <li key={t.title} className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 animate-pulse items-center justify-center rounded-2xl bg-blue-600 text-white [animation-duration:2.6s]">
                        <t.icon size={22} />
                      </span>
                      <span>
                        <span className="block font-bold text-slate-900">{t.title}</span>
                        <span className="mt-0.5 block text-sm leading-relaxed text-slate-600">{t.desc}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Service cards (homepage, original layout) ──────────────────── */}
      {isHome && (
        <section className="py-14 lg:py-24 bg-[#F4F8FE]">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
              <Eyebrow>Our Expertise</Eyebrow>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mt-4">Our Complete Solutions</h2>
              <p className="text-xl text-slate-600 mt-6 leading-relaxed">
                Professional duct and dryer vent cleaning for homes and businesses, written quote first, pay after the job is done.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {serviceCards.map((s, i) => (
                <div key={s.title}
                  className="group relative bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col">
                  {i === 0 && (
                    <div className="absolute top-4 right-4 z-20 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">Best Seller</div>
                  )}
                  <div className="h-56 relative overflow-hidden">
                    <img src={s.image} alt={s.alt} width={900} height={720} loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-8 flex flex-col gap-5 grow">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-2xl bg-blue-50 text-blue-600"><s.icon size={24} /></div>
                      <span className="text-blue-600 font-bold text-lg">{s.price}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{s.title}</h3>
                      <p className="text-slate-600 leading-relaxed mt-2">{s.desc}</p>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {s.benefits.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                          <CheckCircle className="text-blue-500 shrink-0" size={16} />{b}
                        </li>
                      ))}
                    </ul>
                    <Link to={s.path}
                      className="mt-auto bg-slate-900 text-white px-6 py-3.5 rounded-full text-center font-bold hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
                      Book Now <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {isHome && <BeforeAfter />}

      {/* Content sections + quote form ──────────────────────────────── */}
      <section className={`py-14 lg:py-24 ${isHome ? 'bg-white' : 'bg-[#F4F8FE]'}`}>
        <div className="container mx-auto px-4 grid gap-12 lg:grid-cols-[1fr_420px]">
          <div className="space-y-8 min-w-0">
            {page.sections.map((s: any, i: number) => (
              <article key={s.h2}
                className="bg-white rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-500 p-7 sm:p-10">
                <Eyebrow>{`Step ${String(i + 1).padStart(2, '0')}`}</Eyebrow>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-3">{s.h2}</h2>
                {route === '/air-duct-cleaning-cost-houston/' && i === 0 ? (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {[
                      { t: 'Air Duct Cleaning', p: '$199', u: 'basic small-zone starting', d: 'Typical Houston 1-system full cleaning $399 to $699.' },
                      { t: 'Dryer Vent Cleaning', p: '$129', u: 'ground-floor starting', d: 'Upper-floor or roof runs quoted after inspection.' },
                      { t: 'Coil Cleaning & Maintenance', p: '$199', u: 'starting', d: 'Scoped in writing before work starts.' },
                      { t: 'Indoor Air Quality Testing', p: '$249', u: 'starting', d: 'Clear written findings before you decide.' },
                      { t: 'HVAC Restoration', p: '$499', u: 'starting', d: 'Air handler, blower and duct restoration scoped in writing.' },
                    ].map((c) => (
                      <div key={c.t} className="rounded-3xl border border-blue-100/70 bg-[#F4F8FE] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <span className="inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">Written Quote Before Work</span>
                        <h3 className="mt-4 text-lg font-bold text-slate-900">{c.t}</h3>
                        <p className="mt-2"><span className="text-4xl font-extrabold text-blue-600">{c.p}</span> <span className="text-sm font-semibold text-slate-500">{c.u}</span></p>
                        <p className="mt-2 leading-relaxed text-slate-600">{c.d}</p>
                        <ul className="mt-4 space-y-2 text-sm font-semibold text-slate-700">
                          <li className="flex items-center gap-2"><CheckCircle className="shrink-0 text-blue-500" size={16} />Written scope and price first</li>
                          <li className="flex items-center gap-2"><CheckCircle className="shrink-0 text-blue-500" size={16} />Pay After Job Done</li>
                        </ul>
                      </div>
                    ))}
                    <p className="text-sm leading-relaxed text-slate-500 sm:col-span-2">Sanitizing, vent repair, pest removal and guards: Written Quote After Inspection.</p>
                  </div>
                ) : (
                  <p className="mt-4 text-lg text-slate-600 leading-relaxed">{s.body}</p>
                )}
                {s.img && (
                  <div className={`mt-6 rounded-3xl overflow-hidden shadow-lg border-4 border-white ${s.imgSmall ? 'max-w-[304px]' : ''}`}>
                    <img src={s.img} srcSet={srcSetFor(s.img, s.imgW || 1184)} sizes={s.imgSmall ? '304px' : '(max-width:1024px) 100vw, 760px'} alt={s.alt} width={s.imgW || 1184} height={s.imgH || 864} loading="lazy" className={(s.imgSmall || s.imgContain) ? 'w-full h-auto object-cover object-center' : 'w-full aspect-[5/3] object-cover object-center'} />
                  </div>
                )}
              </article>
            ))}

            {route === '/about/' && (
              <article className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-7 sm:p-10">
                <Eyebrow>Our Team</Eyebrow>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-3">Experience You Can Trust</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {[
                    { icon: Shield, title: '11+ Years of Technician Experience', desc: 'Vetted, certified USA partner technicians with 11+ years of hands-on HVAC and air duct cleaning experience.' },
                    { icon: CheckCircle, title: '1,400+ Happy Clients Served', desc: 'Homeowners and businesses served with written scope first and payment after the job is done.' },
                    { icon: MapPin, title: 'Nationwide USA Service Coverage', desc: 'Houston, TX anchor plus partner coverage across the United States. WhatsApp your ZIP to check availability.' },
                  ].map((h) => (
                    <div key={h.title} className="rounded-3xl border border-blue-100/70 bg-[#F4F8FE] p-6">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600"><h.icon size={24} aria-hidden="true" /></span>
                      <h3 className="mt-4 text-lg font-bold text-slate-900">{h.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{h.desc}</p>
                    </div>
                  ))}
                </div>
              </article>
            )}
          </div>

          <aside className="space-y-5 self-start lg:sticky lg:top-24">
            <QuoteForm page={page.route} defaultService={(page as any).service || 'Air Duct Cleaning'} priceBadge={isHome ? undefined : priceBadges[route]} />
            <p className="rounded-3xl border border-slate-100 bg-white shadow-sm p-6 text-sm leading-relaxed text-slate-600">{site.nadca}</p>
          </aside>
        </div>
      </section>



      <section className="bg-white py-14 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <Eyebrow>Questions</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Frequently Asked Questions</h2>
            </div>
            <div className="mt-8 space-y-3">
              {page.faqs.map((f: any) => (
                <details key={f.q} className="group rounded-3xl border border-slate-100 bg-[#F4F8FE] px-6 py-5 transition-all open:bg-white open:shadow-md">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                    {f.q}<ChevronDown size={18} className="shrink-0 text-blue-600 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F8FE] py-14 lg:py-20">
        <div className="container mx-auto px-4">
          <nav aria-label="Related pages" className="mx-auto max-w-6xl text-center">
            <Eyebrow>Keep Exploring</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Explore Apex Services</h2>
            <ul className="mx-auto mt-10 grid max-w-4xl gap-4 text-left font-semibold text-blue-700 sm:grid-cols-2 lg:grid-cols-3">
              {(isHome ? [
                { to: '/services/', label: 'All Apex services' },
                { to: '/air-duct-cleaning-houston/', label: 'Air duct cleaning in Houston' },
                { to: '/dryer-vent-cleaning-houston/', label: 'Dryer vent cleaning in Houston' },
                { to: '/air-duct-cleaning-cost-houston/', label: 'Air duct cleaning cost in Houston' },
                { to: '/commercial-air-duct-cleaning/', label: 'Commercial air duct cleaning' },
                { to: '/contact/', label: 'Contact Apex Duct Cleaning' },
              ] : [
                { to: '/services/', label: 'All Apex services' },
                { to: '/air-duct-cleaning-houston/', label: 'Air duct cleaning in Houston' },
                { to: '/dryer-vent-cleaning-houston/', label: 'Dryer vent cleaning in Houston' },
                { to: '/air-duct-cleaning-cost-houston/', label: 'Air duct cleaning cost in Houston' },
                { to: '/hvac-restoration-houston/', label: 'HVAC restoration in Houston' },
                { to: '/coil-cleaning-houston/', label: 'Coil cleaning in Houston' },
                { to: '/indoor-air-quality-testing-houston/', label: 'Indoor air quality testing in Houston' },
                { to: '/commercial-air-duct-cleaning/', label: 'Commercial air duct cleaning' },
                { to: '/contact/', label: 'Contact Apex Duct Cleaning' },
              ]).map((l) => (
                <li key={l.to}>
                  <Link className="flex items-center justify-between gap-3 rounded-3xl border border-blue-100/70 bg-white px-6 py-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg" to={l.to}>
                    {l.label}<ArrowRight size={18} className="shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {isHome && (<>
      {/* Pricing tiers + inclusions (visual cards, no text table) */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Eyebrow>Transparent Pricing</Eyebrow>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mt-4">Written Quote First. Pay After.</h2>
            <p className="text-xl text-slate-600 mt-6 leading-relaxed">Approved starting anchors below. Your exact price is confirmed in a written scope before work starts, no surprise charges.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {t:'Air Duct Cleaning',p:'$199',u:'basic small-zone starting',d:'Typical Houston 1-system full cleaning $399–$699, written quote first.'},
              {t:'Dryer Vent Cleaning',p:'$129',u:'ground-floor starting',d:'Upper-floor or roof runs: Written Quote After Inspection.'},
              {t:'Coil Cleaning',p:'$199',u:'starting',d:'Coil cleaning & maintenance, scoped in writing before work.'},
              {t:'IAQ Testing',p:'$249',u:'starting',d:'Indoor air quality testing with clear written findings.'},
            ].map((c)=>(
              <div key={c.t} className="rounded-[32px] bg-[#F4F8FE] border border-blue-100/60 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-lg font-bold text-slate-900">{c.t}</h3>
                <p className="mt-4"><span className="text-4xl font-extrabold text-blue-600">{c.p}</span> <span className="text-sm font-semibold text-slate-500">{c.u}</span></p>
                <p className="mt-3 text-slate-600 leading-relaxed">{c.d}</p>
                <p className="mt-4 flex items-center gap-2 text-sm font-bold text-slate-800"><CheckCircle className="text-blue-500" size={16}/>Pay After Job Done</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="rounded-[32px] bg-white border border-slate-100 shadow-sm p-8">
              <h3 className="text-2xl font-bold text-slate-900">What Is Included</h3>
              <ul className="mt-5 space-y-3 text-slate-600">{['Vent-by-vent inspection and condition photos','Rotary brush + vacuum deep cleaning of scoped ducts','Register/vent cleaning within written scope','Final walkthrough before payment'].map(x=><li key={x} className="flex gap-2"><CheckCircle2 className="text-blue-500 shrink-0"/>{x}</li>)}</ul>
            </div>
            <div className="rounded-[32px] bg-white border border-slate-100 shadow-sm p-8">
              <h3 className="text-2xl font-bold text-slate-900">Quoted Separately</h3>
              <ul className="mt-5 space-y-3 text-slate-600">{['Additional systems, zones or hard-to-reach runs','Antimicrobial sanitizing and coil work','Dryer vent repair, guards or bird-nest removal','Anything outside the written scope, approved by you first'].map(x=><li key={x} className="flex gap-2"><CheckCircle2 className="text-blue-500 shrink-0"/>{x}</li>)}</ul>
            </div>
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">Cleaning approach follows NADCA ACR industry guidance for source removal; EPA guidance notes duct cleaning is most useful when ducts are visibly contaminated or airflow is restricted. We confirm need and scope in writing first.</p>
        </div>
      </section>
      {/* ── Process ────────────────────────────────────────────────────── */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mt-4">Simple, Honest, Pay-After</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <div key={p.title}
                className="rounded-[32px] bg-[#F4F8FE] border border-blue-100/60 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <span className="inline-flex w-11 h-11 items-center justify-center rounded-full bg-blue-600 text-white font-extrabold">{i + 1}</span>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why choose us ──────────────────────────────────────────────── */}
      <section className="py-14 lg:py-24 bg-[#F4F8FE]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Eyebrow>Why Choose Us</Eyebrow>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mt-4">Built on Trust, Not Coupons</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((w, i) => (
              <div key={w.title}
                className="rounded-[32px] bg-white border border-slate-100 p-7 shadow-sm hover:shadow-2xl transition-all duration-300">
                <div className="p-3.5 rounded-2xl bg-blue-50 text-blue-600 w-fit"><w.icon size={26} /></div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{w.title}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Coverage (navy accent panel) ───────────────────────────────── */}
      <section className="py-14 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="rounded-[40px] bg-[#0B2545] px-7 py-12 sm:p-14 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-64 h-64 bg-blue-600/30 rounded-full blur-3xl" />
            <div className="relative">
              <span className="text-sky-300 font-bold tracking-widest uppercase text-sm">Service Area</span>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mt-4">Serving Houston, TX &amp;<br className="hidden sm:block" /> Nationwide USA Partner Cities</h2>
              <div className="mt-8 flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto">
                {cities.map((c) => (
                  <span key={c} className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-sm font-semibold">{c}</span>
                ))}
              </div>
              <a href={WA} target="_blank" rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-500 transition-all hover:shadow-xl active:scale-95">
                <MessageCircle size={20} /> WhatsApp: (608) 925-0728
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA band ───────────────────────────────────────────────────── */}
      <section className="pb-16 lg:pb-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight">Ready to Breathe Cleaner?</h2>
          <p className="text-xl text-slate-600 mt-5 max-w-2xl mx-auto leading-relaxed">
            Get your transparent written quote first. Pay only after the job is done, no upfront payment.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3.5">
            <a href="#quote" className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all hover:shadow-xl active:scale-95 inline-flex items-center justify-center gap-2">
              Get My Free Quote <ArrowRight size={20} />
            </a>
            <Link to="/air-duct-cleaning-cost-houston/"
              className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-50 transition-all active:scale-95">
              View Pricing
            </Link>
          </div>
        </div>
      </section>
      </>)}
    </div>
  );
}
