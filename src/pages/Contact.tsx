import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, CheckCircle, Facebook, Twitter, Instagram, Linkedin, Loader2, MessageCircle } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, doc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { Service } from '../types';
import emailjs from '@emailjs/browser';

const iconMap: { [key: string]: any } = {
  Phone, Mail, MapPin
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');
  const [content, setContent] = useState<any>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: serviceParam || '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const unsubContent = onSnapshot(doc(db, 'page_content', 'contact'), (docSnap) => {
      if (docSnap.exists()) {
        setContent(docSnap.data());
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'page_content/contact');
      setLoading(false);
    });

    const qServices = query(collection(db, 'services'), orderBy('title', 'asc'));
    const unsubServices = onSnapshot(qServices, (snapshot) => {
      setServices(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service)));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'services');
    });

    return () => {
      unsubContent();
      unsubServices();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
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
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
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
      phone: '(608) 925-0728',
      email: 'info@apexductcleaning.com',
      address: 'Serving Houston, TX & Nationwide USA Partner Cities'
    }),
    phone: '(608) 925-0728'
  };

  const servicesList = services.length > 0 ? services : [
    { id: 'air-duct', title: 'Air Duct Cleaning' },
    { id: 'hvac-restoration', title: 'HVAC Restoration' },
    { id: 'dryer-vent', title: 'Dryer Vent Cleaning' }
  ];

  const contactItems = [
    { icon: MessageCircle, label: 'WhatsApp', value: '(608) 925-0728', href: 'https://wa.me/16089250728?text=Hello%2C%20I%27m%20interested%20in%20your%20duct%20cleaning%20services', color: 'bg-blue-100 text-blue-600' },
    { icon: Mail, label: 'Email Us', value: contactInfo.email, href: `mailto:${contactInfo.email}`, color: 'bg-blue-100 text-blue-600' },
    { icon: MapPin, label: 'Visit Us', value: contactInfo.address, color: 'bg-blue-100 text-blue-600' },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-blue-600 font-bold tracking-widest uppercase text-sm"
          >
            Contact Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mt-4"
          >
            {contactInfo.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 mt-6 leading-relaxed"
          >
            {contactInfo.description}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-slate-100"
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
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-widest" htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none"
                    placeholder="Tell us about your needs..."
                  />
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
          </motion.div>

          {/* Contact Info Cards */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            {contactItems.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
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
              </motion.div>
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

        {/* ✅ Trust Badges Section */}
        <div className="mt-16 pt-16 border-t border-gray-200">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Why Choose Us?</h2>
            <p className="text-lg text-slate-600">Trusted by thousands for professional service and quality</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {/* Standards badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center p-4 md:p-6 rounded-2xl md:rounded-3xl bg-blue-50/50 hover:bg-blue-50 transition-all group border border-blue-100/50 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-600/10 rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-all">
                <svg className="w-6 h-6 md:w-7 md:h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-xs md:text-sm font-bold text-slate-700 text-center">NADCA (ACR) Standards</span>
              <span className="text-xs text-slate-500 text-center">Industry Standard</span>
            </motion.div>

            {/* Badge 2: Licensed & Insured */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col items-center p-4 md:p-6 rounded-2xl md:rounded-3xl bg-blue-50/50 hover:bg-blue-50 transition-all group border border-blue-100/50 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-600/10 rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-all">
                <svg className="w-6 h-6 md:w-7 md:h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <span className="text-xs md:text-sm font-bold text-slate-700 text-center">Written Scope First</span>
              <span className="text-xs text-slate-500 text-center">No Surprise Charges</span>
            </motion.div>

            {/* Badge 3: 5-Star Service */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col items-center p-4 md:p-6 rounded-2xl md:rounded-3xl bg-yellow-50/50 hover:bg-yellow-50 transition-all group border border-yellow-100/50 hover:border-yellow-200 hover:shadow-lg"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-yellow-500/10 rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-all">
                <svg className="w-6 h-6 md:w-7 md:h-7 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <span className="text-xs md:text-sm font-bold text-slate-700 text-center">Clean & Professional</span>
              <span className="text-xs text-slate-500 text-center">Pay After Job Done</span>
            </motion.div>

            {/* Badge 4: No Hidden Charges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col items-center p-4 md:p-6 rounded-2xl md:rounded-3xl bg-green-50/50 hover:bg-green-50 transition-all group border border-green-100/50 hover:border-green-200 hover:shadow-lg"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-green-500/10 rounded-full flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-all">
                <svg className="w-6 h-6 md:w-7 md:h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-xs md:text-sm font-bold text-slate-700 text-center">No Hidden Charges</span>
              <span className="text-xs text-slate-500 text-center">Pay After Job Done</span>
            </motion.div>
          </div>
        </div>
      </div>
      </div>
    </div>
      </div>
  );
}
