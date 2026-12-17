import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import data from '../content/pages.json';
import QuoteForm from './QuoteForm';

type Page = (typeof data.pages)[number];

export default function MoneyPage({ route }: { route: string }) {
  const page = data.pages.find((p) => p.route === route) as Page;
  const site = data.site;
  const wa = `https://wa.me/16089250728?text=${encodeURIComponent(`Hi Apex Duct Cleaning, I need a quote. My ZIP is:`)}`;
  return (
    <div className="bg-white pb-28 pt-24 lg:pb-16 lg:pt-28">
      <section className="container mx-auto px-4">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-wide text-[#0052CC]">{site.area}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-[#0B2545] sm:text-5xl">{page.h1}</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">{page.answer}</p>
            <div className="mt-5 inline-block rounded-2xl bg-[#0052CC] px-5 py-3 text-lg font-extrabold text-white">{page.badge}</div>
            <p className="mt-4 font-semibold text-[#0B2545]">{site.usp}</p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-[#0052CC] px-5 py-4 text-lg font-bold text-white hover:bg-[#0B2545]"><MessageCircle /> WhatsApp Now</a>
              <a href="#quote" className="flex min-h-[56px] items-center justify-center rounded-xl border-2 border-[#0052CC] px-5 py-4 text-lg font-bold text-[#0052CC] hover:bg-[#EBF3FA]">60-Sec Quote</a>
            </div>
            <p className="mt-4 text-sm text-slate-600">Nationwide / WhatsApp Dispatch Line: <a className="font-bold text-[#0052CC]" href="tel:+16089250728">(608) 925-0728</a> · {site.tagline}</p>
          </div>
          <img src={page.heroImg} alt={page.heroAlt} width={1118} height={896} fetchPriority="high" className="aspect-[5/4] w-full rounded-3xl border-4 border-[#EBF3FA] object-cover shadow-sm" />
        </div>
      </section>

      <section className="container mx-auto mt-10 px-4">
        <div className="grid gap-3 rounded-3xl bg-[#EBF3FA] p-5 sm:grid-cols-3">
          {['Pay After Job Done','Transparent Written Scope','Fast WhatsApp Booking'].map((t) => (
            <div key={t} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-bold text-[#0B2545]"><CheckCircle2 className="shrink-0 text-[#2196F3]" /> {t}</div>
          ))}
        </div>
      </section>

      <section className="container mx-auto mt-12 grid gap-10 px-4 lg:grid-cols-[1fr_420px]">
        <div className="space-y-10">
          {page.sections.map((s: any) => (
            <article key={s.h2}>
              <h2 className="text-3xl font-extrabold text-[#0B2545]">{s.h2}</h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-700">{s.body}</p>
              {s.img && <img src={s.img} alt={s.alt} width={900} height={720} loading="lazy" className="mt-5 aspect-[5/4] w-full rounded-3xl border-4 border-[#EBF3FA] object-cover" />}
            </article>
          ))}
          <article>
            <h2 className="text-3xl font-extrabold text-[#0B2545]">Frequently Asked Questions</h2>
            <div className="mt-5 space-y-3">
              {page.faqs.map((f: any) => (
                <details key={f.q} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <summary className="cursor-pointer font-bold text-[#0B2545]">{f.q}</summary>
                  <p className="mt-2 leading-relaxed text-slate-700">{f.a}</p>
                </details>
              ))}
            </div>
          </article>
          <nav aria-label="Related pages" className="rounded-3xl bg-[#EBF3FA] p-6">
            <h2 className="text-xl font-extrabold text-[#0B2545]">Explore Apex Services</h2>
            <ul className="mt-3 space-y-2 font-semibold text-[#0052CC]">
              <li><Link to="/air-duct-cleaning-houston/">Air duct cleaning in Houston</Link></li>
              <li><Link to="/dryer-vent-cleaning-houston/">Dryer vent cleaning in Houston</Link></li>
              <li><Link to="/air-duct-cleaning-cost-houston/">Air duct cleaning cost in Houston</Link></li>
              <li><Link to="/commercial-air-duct-cleaning/">Commercial air duct cleaning</Link></li>
              <li><Link to="/about/">About Apex Duct Cleaning</Link></li>
              <li><Link to="/contact/">Contact Apex Duct Cleaning</Link></li>
            </ul>
          </nav>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <QuoteForm page={page.route} defaultService={(page as any).service || 'Air Duct Cleaning'} />
          <p className="mt-4 rounded-2xl border border-slate-200 p-4 text-sm leading-relaxed text-slate-700">{site.nadca}</p>
        </aside>
      </section>
    </div>
  );
}
