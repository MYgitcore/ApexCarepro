import { Link } from 'react-router-dom';
import {
  Wind, Sparkles, Wrench, Snowflake, Gauge, Building2,
  CheckCircle, ArrowRight, ChevronDown, MessageCircle,
} from 'lucide-react';
import data from '../content/pages.json';
import QuoteForm from './QuoteForm';
import Breadcrumbs from './Breadcrumbs';
import BeforeAfter from './BeforeAfter';

const WA = 'https://wa.me/16089250728?text=Hi%20Apex%20Duct%20Cleaning%2C%20I%20need%20a%20quote.%20My%20ZIP%20is%3A';

export const allServices = [
  {
    id: 'air-duct-cleaning', title: 'Air Duct Cleaning', price: 'From $199', path: '/air-duct-cleaning-houston/', icon: Wind,
    image: '/images/apex-technician-ceiling-vent-cleaning-houston.webp', width: 1120, height: 892,
    alt: 'Apex technician cleaning a ceiling air vent in a Houston home',
    desc: 'Deep removal of dust, debris and buildup from vents and ductwork for cleaner airflow throughout your home.',
    benefits: ['Improved Air Quality', 'Energy Efficiency', 'Reduced Dust', 'Pay After Job Done'],
  },
  {
    id: 'dryer-vent-cleaning', title: 'Dryer Vent Cleaning', price: 'From $129', path: '/dryer-vent-cleaning-houston/', icon: Sparkles,
    image: '/images/dryer-vent-before-cleaning.webp', width: 590, height: 393,
    alt: 'Dryer vent clogged with lint before professional cleaning',
    desc: 'High-pressure lint removal through the full vent run to help your dryer run safer and dry faster.',
    benefits: ['Fire-Risk Reduction', 'Faster Drying', 'Lower Energy Bills', 'Pay After Job Done'],
  },
  {
    id: 'hvac-restoration', title: 'HVAC Restoration', price: 'Written Quote After Inspection', path: '/hvac-restoration-houston/', icon: Wrench,
    image: '/images/attic-air-handler-duct-restoration.webp', width: 1247, height: 832,
    alt: 'Attic air handler and insulated ductwork during HVAC restoration',
    desc: 'Air handler, blower and duct system restoration scoped after inspection, with every step confirmed in writing.',
    benefits: ['System Performance', 'Written Scope First', 'Cost Control', 'Pay After Job Done'],
  },
  {
    id: 'coil-cleaning', title: 'Coil Cleaning & Maintenance', price: 'From $199', path: '/coil-cleaning-houston/', icon: Snowflake,
    image: '/images/coil-spray-wash-cleaning.webp', width: 1280, height: 768,
    alt: 'Technician spray washing a dirty condenser coil during coil cleaning',
    desc: 'Professional cleaning of evaporator and condenser coils to support better cooling and system efficiency.',
    benefits: ['Better Cooling', 'Lower Energy Bills', 'Compressor Protection', 'Pay After Job Done'],
  },
  {
    id: 'iaq-testing', title: 'Indoor Air Quality Testing', price: 'From $249', path: '/indoor-air-quality-testing-houston/', icon: Gauge,
    image: '/images/iaq-technician-vent-testing.webp', width: 1247, height: 832,
    alt: 'Apex technician testing air at a ceiling vent during indoor air quality testing',
    desc: 'Indoor air quality testing with clear written findings, so you can decide next steps with real measurements.',
    benefits: ['Written Findings', 'Pollutant Checks', 'Humidity Review', 'Expert Guidance'],
  },
  {
    id: 'commercial-cleaning', title: 'Commercial Air Duct Cleaning', price: 'Written Quote After Inspection', path: '/commercial-air-duct-cleaning/', icon: Building2,
    image: '/images/apex-branded-truck-houston.webp', width: 1118, height: 896,
    alt: 'Apex Duct Cleaning branded service truck in Houston, Texas',
    desc: 'Apartments, hotels, clinics and laundromats, scoped in writing per site and scheduled around your operations.',
    benefits: ['Written Site Scope', 'Flexible Scheduling', 'Completion Photos', 'Pay After Completion'],
  },
];

export default function ServicesPage() {
  const page = data.pages.find((p) => p.route === '/services/') as any;
  const site = data.site;
  return (
    <div className="overflow-x-clip pb-24 lg:pb-0">
      <section className="bg-gradient-to-br from-blue-50 via-white to-[#EBF3FA] pb-14 pt-28 lg:pb-20 lg:pt-36">
        <div className="container mx-auto px-4 text-center">
          <Breadcrumbs route="/services/" centered />
          <span className="mt-4 block text-sm font-bold uppercase tracking-widest text-blue-600">Our Services</span>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">{page.h1}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 lg:text-xl">{page.heroSub}</p>
          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
            <a href="#quote" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-blue-700 hover:shadow-xl active:scale-95">
              Request Service <ArrowRight size={20} />
            </a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-4 text-lg font-bold text-slate-900 transition-all hover:bg-slate-50 active:scale-95">
              <MessageCircle size={20} className="text-blue-600" /> WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F8FE] py-14 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            {allServices.map((s) => (
              <article key={s.id} id={s.id} className="group flex scroll-mt-32 flex-col overflow-hidden rounded-[32px] border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:shadow-2xl sm:flex-row">
                <div className="relative h-56 shrink-0 overflow-hidden sm:h-auto sm:w-2/5">
                  <img src={s.image} alt={s.alt} width={s.width} height={s.height} loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="flex grow flex-col gap-4 p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="rounded-2xl bg-blue-50 p-3 text-blue-600"><s.icon size={24} /></div>
                    <span className="text-right text-sm font-bold text-blue-600 sm:text-base">{s.price}</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">{s.title}</h2>
                    <p className="mt-2 leading-relaxed text-slate-600">{s.desc}</p>
                  </div>
                  <ul className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                    {s.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <CheckCircle className="shrink-0 text-blue-500" size={16} />{b}
                      </li>
                    ))}
                  </ul>
                  <Link to={s.path} className="mt-auto flex items-center justify-center gap-2 rounded-full bg-[#0B2545] px-6 py-3.5 text-center font-bold text-white transition-all hover:bg-blue-600">
                    Book Now <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center leading-relaxed text-slate-600">{page.answer}</p>
          <p className="mt-3 text-center font-semibold text-slate-800">{site.usp}</p>
        </div>
      </section>

      <BeforeAfter />

      <section className="bg-[#F4F8FE] py-14 lg:py-20">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1fr_420px]">
          <div className="min-w-0 space-y-8">
            {page.sections.map((s: any, i: number) => (
              <article key={s.h2} className="rounded-[32px] border border-slate-100 bg-white p-7 shadow-sm sm:p-10">
                <span className="text-sm font-bold uppercase tracking-widest text-blue-600">{`Step ${String(i + 1).padStart(2, '0')}`}</span>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{s.h2}</h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">{s.body}</p>
              </article>
            ))}
          </div>
          <aside className="space-y-5 self-start lg:sticky lg:top-24">
            <QuoteForm page="/services/" defaultService="Air Duct Cleaning" />
            <p className="rounded-3xl border border-slate-100 bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-sm">{site.nadca}</p>
          </aside>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">Questions</span>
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
    </div>
  );
}
