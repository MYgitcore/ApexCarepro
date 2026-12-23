import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const services = [
  { label: 'Air Duct Cleaning (From $199)', value: 'Air Duct Cleaning' },
  { label: 'Dryer Vent Cleaning (From $129)', value: 'Dryer Vent Cleaning' },
  { label: 'HVAC Restoration (From $499)', value: 'HVAC Restoration' },
  { label: 'Coil Cleaning & Maintenance (From $199)', value: 'Coil Cleaning' },
  { label: 'Indoor Air Quality Testing (From $249)', value: 'IAQ Testing' },
  { label: 'Commercial Air Duct Cleaning', value: 'Commercial Air Duct Cleaning' },
  { label: 'Not Sure / Need Advice', value: 'Not Sure / Need Advice' },
  { label: 'General Inquiry / Contact Only', value: 'General Inquiry / Contact Only' },
];
const sizes = ['Small zone','1 system (typical)','Large or multi-system','Commercial property'];

export default function QuoteForm({ defaultService = 'Air Duct Cleaning', page = '/', priceBadge }: { defaultService?: string; page?: string; priceBadge?: string }) {
  const [step, setStep] = useState(1);
  const [zip, setZip] = useState('');
  const [service, setService] = useState(defaultService);
  const [size, setSize] = useState(sizes[1]);
  const [vents, setVents] = useState('11–20');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [street, setStreet] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [humanCheck, setHumanCheck] = useState('');
  const [math] = useState(() => ({ a: 2 + Math.floor(Math.random() * 7), b: 2 + Math.floor(Math.random() * 7) }));
  const startedAt = useRef(Date.now());
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const message = `60-Second Quote: Street Address: ${street}. ZIP: ${zip}. Service: ${service}. Home/vents: ${size}, vents ${vents}. Phone/WhatsApp: ${phone}. Email: ${email}. Page: ${page}`;
  const waLink = `https://wa.me/16089250728?text=${encodeURIComponent(`Hi Apex Duct Cleaning, I need a quote. ZIP: ${zip}. Service: ${service}. Home/vents: ${size}. My number: ${phone}. Page: ${page}`)}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) { setStatus('Please enter a valid 5-digit ZIP code.'); setStep(1); return; }
    if (phone.replace(/\D/g, '').length < 10) { setStatus('Please enter a valid phone / WhatsApp number.'); return; }
    if (honeypot) { setStatus('Almost done, tap Send in WhatsApp and we will reply with your written-quote next step. No upfront payment.'); return; }
    if (Date.now() - startedAt.current < 3000) { setStatus('Please take a moment to review your details, then submit again.'); return; }
    if (Number(humanCheck) !== math.a + math.b) { setStatus(`Human Check: please answer ${math.a} + ${math.b} correctly.`); return; }
    setSubmitting(true); setStatus('');
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      if (serviceId && templateId && publicKey && formRef.current) {
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      }
      setStatus('Almost done, tap Send in WhatsApp and we will reply with your written-quote next step. No upfront payment.');
    } catch {
      setStatus('Almost done, tap Send in WhatsApp and we will reply with your written-quote next step. No upfront payment.');
    } finally { setSubmitting(false); }
  }

  const btn = 'w-full rounded-full bg-blue-600 px-5 py-3.5 font-bold text-white hover:bg-blue-700 hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-60';
  const input = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2196F3]';

  return (
    <div id="quote" className="rounded-[32px] border border-slate-100 bg-white p-6 sm:p-8 shadow-2xl shadow-blue-900/10">
      {priceBadge && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-blue-600 px-3.5 py-1.5 text-sm font-bold text-white">{priceBadge}</span>
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">Same-Week Slots Open</span>
        </div>
      )}
      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Get My 60-Second Quote</h2>
      <p className="mt-1 text-sm text-slate-700">Pay After Job Done, No Upfront Payment. Step {step} of 3</p>
      <div className="mt-3 h-2 rounded-full bg-white"><div className="h-2 rounded-full bg-[#0052CC] transition-all" style={{ width: `${step * 33.33}%` }} /></div>
      <form ref={formRef} onSubmit={submit} className="mt-5 space-y-4">
        {/* Hidden fields reuse the exact existing EmailJS payload format (name/email/phone/service/message) */}
        <input type="hidden" name="name" value={name || 'Website Quote Lead'} />
        <input type="hidden" name="email" value={email} />
        <input type="hidden" name="phone" value={phone} />
        <input type="hidden" name="service" value={service} />
        <input type="hidden" name="message" value={message} />
        {step === 1 && (<div>
          <label htmlFor="zip" className="mb-2 block font-semibold text-[#0B2545]">Your ZIP Code</label>
          <input id="zip" inputMode="numeric" maxLength={5} value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))} placeholder="e.g. 77001" className={input} />
          <button type="button" className={`${btn} mt-4`} onClick={() => /^\d{5}$/.test(zip) ? setStep(2) : setStatus('Please enter a valid 5-digit ZIP code.')}>Continue</button>
        </div>)}
        {step === 2 && (<div>
          <label htmlFor="qservice" className="mb-2 block font-semibold text-[#0B2545]">Select Service</label>
          <select id="qservice" value={service} onChange={(e) => setService(e.target.value)} className={input}>{services.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select>
          <div className="mt-4 flex gap-2"><button type="button" className="rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-bold" onClick={() => setStep(1)}>Back</button><button type="button" className={btn} onClick={() => setStep(3)}>Continue</button></div>
        </div>)}
        {step === 3 && (<div className="space-y-3">
          <div><label htmlFor="size" className="mb-2 block font-semibold text-[#0B2545]">Home Size / Property</label>
          <select id="size" value={size} onChange={(e) => setSize(e.target.value)} className={input}>{sizes.map((s) => <option key={s}>{s}</option>)}</select></div>
          <div><label htmlFor="vents" className="mb-2 block font-semibold text-[#0B2545]">Number of Vents</label>
          <select id="vents" value={vents} onChange={(e) => setVents(e.target.value)} className={input}>{['1–10','11–20','21+','Not sure'].map((s) => <option key={s}>{s}</option>)}</select></div>
          <div><label htmlFor="qname" className="mb-2 block font-semibold text-[#0B2545]">Your Name (optional)</label>
          <input id="qname" value={name} onChange={(e) => setName(e.target.value)} className={input} placeholder="Your name" /></div>
          <div><label htmlFor="qphone" className="mb-2 block font-semibold text-[#0B2545]">Phone / WhatsApp Number</label>
          <input id="qphone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={input} placeholder="(555) 555-5555" /></div>
          <div><label htmlFor="qstreet" className="mb-2 block font-semibold text-[#0B2545]">Street Address</label>
          <input id="qstreet" autoComplete="street-address" value={street} onChange={(e) => setStreet(e.target.value)} className={input} placeholder="Street address" /></div>
          <div><label htmlFor="qemail" className="mb-2 block font-semibold text-[#0B2545]">Email (optional)</label>
          <input id="qemail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} placeholder="you@example.com" /></div>
          <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
            <label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
          </div>
          <div><label htmlFor="qhuman" className="mb-2 block font-semibold text-[#0B2545]">Human Check: {math.a} + {math.b} = ?</label>
          <input id="qhuman" inputMode="numeric" required value={humanCheck} onChange={(e) => setHumanCheck(e.target.value.replace(/[^0-9]/g, ''))} className={input} placeholder="Your answer" /></div>
          <label className="flex items-start gap-2 text-sm text-slate-700"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" /> Text/WhatsApp me about my quote</label>
          <div className="flex gap-2"><button type="button" className="rounded-xl border border-slate-300 bg-white px-5 py-3.5 font-bold" onClick={() => setStep(2)}>Back</button>
          <button type="submit" disabled={submitting} className={btn}>{submitting ? 'Sending…' : 'Get My Quote'}</button></div>
          {status && <div className="rounded-xl bg-white p-4 text-sm text-slate-800" aria-live="polite"><p>{status}</p>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block rounded-xl bg-[#0052CC] px-5 py-3 font-bold text-white">Send on WhatsApp</a></div>}
        </div>)}
        {step !== 3 && status && <p className="text-sm font-semibold text-red-700" aria-live="polite">{status}</p>}
      </form>
    </div>
  );
}
