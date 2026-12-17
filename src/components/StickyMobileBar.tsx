import { Phone, MessageCircle } from 'lucide-react';
export default function StickyMobileBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t-2 border-[#2196F3] bg-white px-3 pb-[env(safe-area-inset-bottom)] pt-2 lg:hidden">
      <p className="pb-1.5 text-center text-[11px] font-semibold text-slate-600">Nationwide / WhatsApp Dispatch Line — Pay After Job Done</p>
      <div className="grid grid-cols-2 gap-2 pb-2">
        <a href="tel:+16089250728" className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-[#0B2545] font-bold text-[#0B2545]"><Phone size={18} /> Call Now</a>
        <a href="https://wa.me/16089250728?text=Hi%20Apex%20Duct%20Cleaning%2C%20I%20need%20a%20quote.%20My%20ZIP%20is%3A" target="_blank" rel="noopener noreferrer" className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#0052CC] font-bold text-white"><MessageCircle size={18} /> WhatsApp Now</a>
      </div>
    </div>
  );
}
