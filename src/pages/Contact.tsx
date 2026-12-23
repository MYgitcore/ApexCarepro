import React, { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, CheckCircle, CheckCircle2, Lock, Star, ShieldCheck, Facebook, Twitter, Instagram, Linkedin, Loader2, MessageCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Breadcrumbs from '../components/Breadcrumbs';

const iconMap: { [key: string]: any } = {
  Phone, Mail, MapPin
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');
  const content: any = null;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: serviceParam || '',
    street: '',
    zip: '',
    message: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [humanCheck, setHumanCheck] = useState('');
  const [humanError, setHumanError] = useState('');
  const [math] = useState(() => ({ a: 2 + Math.floor(Math.random() * 7), b: 2 + Math.floor(Math.random() * 7) }));
  const startedAt = useRef(Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) { setIsSuccess(true); return; }
    if (Date.now() - startedAt.current < 3000) { setHumanError('Please take a moment to review your details, then submit again.'); return; }
    if (Number(humanCheck) !== math.a + math.b) { setHumanError(`Human Check: please answer ${math.a} + ${math.b} correctly.`); return; }
    setHumanError('');
    setIsSubmitting(true);

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (
        !serviceId || serviceId === 'your_service_id' ||
        !templateId || templateId === 'your_template_id' ||
        !publicKey || publicKey === 'your_public_key'
      ) {
        alert('Please configure your actual EmailJS keys in the .env file first! Currently, it has placeholder values.');
        setIsSubmitting(false);
        return;
      }

      await emailjs.sendForm(
        serviceId,
        templateId,
        e.currentTarget,
        publicKey
      );

      // Track Meta Pixel Lead event
      if (typeof (window as any).fbq === 'function') {
        (window as any).fbq('track', 'Lead', {
          content_name: formData.service || 'General Inquiry',
          content_category: 'Contact Form Submission',
          status: 'Submitted'
        });
      }

      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', service: '', street: '', zip: '', message: '' });
    } catch (error: any) {
      console.error('EmailJS submission error:', error);
      alert('Failed to send message: ' + (error?.text || error?.message || 'Please check your EmailJS keys and console logs.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = {
    ...(content?.info || {
      title: 'Get in Touch',
      description: 'Have questions about our services or need to schedule an inspection? Our team is here to help you breathe easier.',
      phone: '(346) 458-0862',
      email: 'info@apexductcleaning.com',
      address: 'Serving Houston, TX & Nationwide USA Partner Cities'
    }),
    phone: '(346) 458-0862'
  };

  const servicesList = [
    { id: 'air-duct', label: 'Air Duct Cleaning (From $199)', value: 'Air Duct Cleaning' },
    { id: 'dryer-vent', label: 'Dryer Vent Cleaning (From $129)', value: 'Dryer Vent Cleaning' },
    { id: 'hvac-restoration', label: 'HVAC Restoration (From $499)', value: 'HVAC Restoration' },
    { id: 'coil-cleaning', label: 'Coil Cleaning & Maintenance (From $199)', value: 'Coil Cleaning' },
    { id: 'iaq-testing', label: 'Indoor Air Quality Testing (From $249)', value: 'IAQ Testing' },
    { id: 'commercial', label: 'Commercial Air Duct Cleaning', value: 'Commercial Air Duct Cleaning' },
    { id: 'not-sure', label: 'Not Sure / Need Advice', value: 'Not Sure / Need Advice' },
    { id: 'general-inquiry', label: 'General Inquiry / Contact Only', value: 'General Inquiry / Contact Only' },
  ];

  const contactItems = [
    { icon: Phone, label: 'Call (Houston / USA)', value: '(346) 458-0862', href: 'tel:+13464580862', color: 'bg-blue-100 text-blue-600' },
    { icon: MessageCircle, label: 'WhatsApp Dispatch', value: '(608) 925-0728', href: 'https://wa.me/16089250728?text=Hello%2C%20I%27m%20interested%20in%20your%20duct%20cleaning%20services', color: 'bg-blue-100 text-blue-600' },
    { icon: Mail, label: 'Email Us', value: contactInfo.email, href: `mailto:${contactInfo.email}`, color: 'bg-blue-100 text-blue-600' },
    { icon: MapPin, label: 'Visit Us', value: contactInfo.address, color: 'bg-blue-100 text-blue-600' },
  ];

  const whyChooseUs = [
    { icon: CheckCircle2, title: 'NADCA (ACR) Standards', sub: 'Industry Standard', card: 'bg-blue-50/70 border-blue-100 hover:border-blue-200', tile: 'bg-blue-100 text-blue-600' },
    { icon: Lock, title: 'Written Scope First', sub: 'No Surprise Charges', card: 'bg-sky-50/70 border-sky-100 hover:border-sky-200', tile: 'bg-sky-100 text-sky-600' },
    { icon: Star, title: 'Clean & Professional', sub: 'Pay After Job Done', card: 'bg-amber-50/80 border-amber-100 hover:border-amber-200', tile: 'bg-amber-100 text-amber-500' },
    { icon: ShieldCheck, title: 'No Hidden Charges', sub: 'Pay After Job Done', card: 'bg-green-50/70 border-green-100 hover:border-green-200', tile: 'bg-green-100 text-green-600' },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="mb-5"><Breadcrumbs route="/contact/" centered /></div>
          <span
            className="text-blue-600 font-bold tracking-widest uppercase text-sm"
          >
            Contact Us
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mt-4"
          >
            {contactInfo.title}
          </h1>
          <p
            className="text-xl text-slate-600 mt-6 leading-relaxed"
          >
            {contactInfo.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div
            id="quote-form" className="lg:col-span-2 scroll-mt-32 bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-slate-100"
          >
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-6 py-12">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle size={48} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Message Sent!</h2>
                <p className="text-lg text-slate-600 max-w-md">
                  Thank you for reaching out. One of our experts will contact you shortly to discuss your needs.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-8"
            >

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-widest" htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-widest" htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-widest" htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-widest" htmlFor="service">Select Service</label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all appearance-none"
                    >
                      <option value="">Select a service</option>
                      {servicesList.map((s) => (
                        <option key={s.id} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-widest" htmlFor="street">Street Address</label>
                    <input id="street" name="street_address" autoComplete="street-address" type="text" value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      placeholder="Street address" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-widest" htmlFor="zip">ZIP Code</label>
                    <input id="zip" name="zip_code" autoComplete="postal-code" inputMode="numeric" maxLength={5} type="text" value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value.replace(/\D/g, '') })}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      placeholder="77001" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-widest" htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message_text"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none"
                    placeholder="Tell us about your needs..."
                  />
                </div>

                <input type="hidden" name="message" value={`${formData.message} Street Address: ${formData.street}. ZIP: ${formData.zip}.`} />
                <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                  <label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-widest" htmlFor="human-check">Human Check: {math.a} + {math.b} = ?</label>
                  <input id="human-check" inputMode="numeric" required type="text" value={humanCheck}
                    onChange={(e) => setHumanCheck(e.target.value.replace(/[^0-9]/g, ''))}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                    placeholder="Your answer" />
                  {humanError && <p className="text-sm font-semibold text-red-700" aria-live="polite">{humanError}</p>}
                </div>

                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="bg-blue-600 text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl active:scale-95"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={24} />
                </button>
              </form>
            )}
          </div>

          {/* Contact Info Cards */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            {contactItems.map((info, index) => (
              <div
                key={info.label}
                className="p-6 md:p-8 rounded-3xl bg-slate-50 border border-slate-100 flex items-center gap-4 md:gap-6 hover:bg-white hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`p-4 rounded-2xl ${info.color} shrink-0`}>
                  <info.icon size={24} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm text-slate-500 font-bold uppercase tracking-widest">{info.label}</span>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-lg font-bold text-[#0f3b5e] hover:text-blue-600 hover:underline transition-all break-all"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <span className="text-lg font-bold text-slate-900 break-words">{info.value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Support Image Placeholder */}
            <div className="mt-4 rounded-3xl overflow-hidden shadow-lg h-80 bg-slate-200 relative group">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800"
                alt="Friendly HVAC Technician"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/apex-technician-vacuum-equipment.webp';
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-slate-900/40 backdrop-blur-[2px]">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mb-4 shadow-xl animate-bounce">
                  <MessageCircle size={32} />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">Expert Support</h4>
                <p className="text-blue-50 font-medium leading-relaxed">
                  Our certified technicians are ready to help you with all your HVAC needs.
                </p>
                <a
                  href="https://wa.me/16089250728?text=Hello%2C%20I%27m%20interested%20in%20your%20duct%20cleaning%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 bg-white text-blue-600 px-6 py-2 rounded-full font-bold text-sm hover:bg-blue-50 transition-all shadow-lg"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Social Sharing */}
            <div className="mt-8 p-8 rounded-3xl bg-blue-600 text-white shadow-xl">
              <h3 className="text-xl font-bold mb-6">Connect With Us</h3>
              <div className="flex gap-4">
                {[
                  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/ApexDuctCleaningUSA' },
                  { icon: Twitter, label: 'Twitter', href: '#' },
                  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/apexduct.cleaning' },
                  { icon: Linkedin, label: 'LinkedIn', href: '#' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center hover:bg-white/40 transition-all active:scale-90"
                    aria-label={social.label}
                  >
                    <social.icon size={24} />
                  </a>
                ))}
            </div>
              <p className="mt-6 text-blue-100 text-sm leading-relaxed">
                Follow us for air quality tips, special offers, and behind-the-scenes looks at our restoration projects.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us, below the contact form */}
        <section aria-labelledby="why-choose-us" className="mt-20 md:mt-24 pt-16 md:pt-20 border-t border-slate-200 pb-4">
          <div
            className="text-center max-w-3xl mx-auto mb-12 md:mb-14"
          >
            <h2 id="why-choose-us" className="text-4xl md:text-5xl font-extrabold text-[#0B2545] tracking-tight">Why Choose Us?</h2>
            <p className="text-lg md:text-xl text-slate-600 mt-4 leading-relaxed">Professional service, written scope and pay-after-job-done peace of mind</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 max-w-6xl mx-auto">
            {whyChooseUs.map((item, i) => (
              <div
                key={item.title}
                className={`flex flex-col items-center text-center px-6 py-10 md:py-12 rounded-[32px] border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 ${item.card}`}
              >
                <div className={`w-16 h-16 md:w-[72px] md:h-[72px] rounded-full flex items-center justify-center mb-6 ${item.tile}`}>
                  <item.icon size={32} strokeWidth={2.2} aria-hidden="true" />
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold text-[#0B2545] leading-snug">{item.title}</h3>
                <p className="text-base md:text-lg text-slate-500 mt-2 leading-relaxed">{item.sub}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
