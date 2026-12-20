import { Phone, MessageCircle } from 'lucide-react';
export default function StickyMobileBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-100 bg-white/95 backdrop-blur-md shadow-[0_-8px_30px_rgba(11,37,69,0.08)] px-3 pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="py-2">
        <p className="pb-1 text-center text-[10px] leading-tight font-semibold text-slate-600">Nationwide / WhatsApp Dispatch Line, Pay After Job Done</p>
        <div className="grid grid-cols-2 gap-2">
          <a href="tel:+16089250728" className="flex h-11 min-h-[44px] items-center justify-center gap-1.5 rounded-full border-2 border-slate-900 bg-white text-sm font-bold text-[#0B2545]"><Phone size={16} /> Call Now</a>
          <a href="https://wa.me/16089250728?text=Hi%20Apex%20Duct%20Cleaning%2C%20I%20need%20a%20quote.%20My%20ZIP%20is%3A" target="_blank" rel="noopener noreferrer" className="flex h-11 min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-blue-600 shadow-lg shadow-blue-600/30 text-sm font-bold text-white"><MessageCircle size={16} /> WhatsApp Now</a>
        </div>
      </div>
    </div>
  );
}
