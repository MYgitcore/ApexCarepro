import { Link } from 'react-router-dom';
import { MessageCircle, Mail, MapPin, Facebook, Phone } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="border-t-4 border-[#2196F3] bg-[#EBF3FA] pb-32 pt-14 text-slate-700 lg:pb-10">
      <div className="container mx-auto grid gap-10 px-4 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 font-semibold text-[#0B2545]">Breathe Cleaner. Live Better.</p>
          <p className="mt-2 leading-relaxed">Professional air duct and dryer vent cleaning. Pay After Job Done, No Upfront Payment, Transparent Written Scope &amp; Fast WhatsApp Booking.</p>
          <a href="https://facebook.com/apexductcleaningusa" target="_blank" rel="noopener noreferrer" aria-label="Apex Duct Cleaning on Facebook" className="mt-4 inline-flex rounded-full bg-white p-2.5 text-[#0052CC]"><Facebook size={18} /></a>
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-[#0B2545]">Quick Links</h2>
          <ul className="mt-4 space-y-3 font-semibold">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about/">About Us</Link></li>
            <li><Link to="/air-duct-cleaning-cost-houston/">Pricing</Link></li>
            <li><Link to="/contact/">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-[#0B2545]">Services</h2>
          <ul className="mt-4 space-y-3 font-semibold">
            <li><Link to="/air-duct-cleaning-houston/">Air Duct Cleaning</Link></li>
            <li><Link to="/dryer-vent-cleaning-houston/">Dryer Vent Cleaning</Link></li>
            <li><Link to="/commercial-air-duct-cleaning/">Commercial Cleaning</Link></li>
            <li><Link to="/air-duct-cleaning-cost-houston/">Cost &amp; Pricing</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-[#0B2545]">Contact Info</h2>
          <ul className="mt-4 space-y-3">
            <li className="flex gap-3"><MapPin className="shrink-0 text-[#0052CC]" size={20} /><span>Serving Houston, TX &amp; Nationwide USA Partner Cities</span></li>
            <li className="flex gap-3"><Phone className="shrink-0 text-[#0052CC]" size={20} /><span>Call (Houston / USA): <a className="font-bold text-[#0052CC]" href="tel:+13464580862">(346) 458-0862</a></span></li>
            <li className="flex gap-3"><MessageCircle className="shrink-0 text-[#0052CC]" size={20} /><span>WhatsApp Dispatch: <a className="font-bold text-[#0052CC]" href="https://wa.me/16089250728" target="_blank" rel="noopener noreferrer">(608) 925-0728</a></span></li>
            <li className="flex gap-3"><Mail className="shrink-0 text-[#0052CC]" size={20} /><a href="mailto:info@apexductcleaning.com">info@apexductcleaning.com</a></li>
            <li className="font-semibold text-[#0B2545]">Flexible Same-Week Scheduling. Message Anytime on WhatsApp</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-10 flex flex-col justify-between gap-4 border-t border-white px-4 pt-6 text-sm md:flex-row">
        <p>© {new Date().getFullYear()} Apex Duct Cleaning. All rights reserved.</p>
        <div className="flex gap-6 font-semibold"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></div>
      </div>
    </footer>
  );
}
