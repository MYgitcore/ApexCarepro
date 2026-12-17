import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import Logo from './Logo';

const services = [
  { name: 'Air Duct Cleaning', path: '/air-duct-cleaning-houston/' },
  { name: 'Dryer Vent Cleaning', path: '/dryer-vent-cleaning-houston/' },
  { name: 'Commercial', path: '/commercial-air-duct-cleaning/' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); setDrop(false); }, [location]);
  const linkCls = 'text-sm font-semibold text-slate-700 hover:text-[#0052CC]';
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#EBF3FA] bg-white/95 shadow-sm backdrop-blur">
      <div className="container mx-auto flex items-center justify-between px-4 py-2.5">
        <Link to="/" aria-label="Apex Duct Cleaning home"><Logo /></Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          <Link className={linkCls} to="/">Home</Link>
          <div className="relative">
            <button className={`${linkCls} flex items-center gap-1`} onClick={() => setDrop(!drop)} aria-expanded={drop}>Services <ChevronDown size={16} /></button>
            {drop && <div className="absolute left-0 top-8 w-60 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
              {services.map((s) => <Link key={s.path} to={s.path} className="block rounded-xl px-3 py-2.5 font-semibold text-slate-700 hover:bg-[#EBF3FA] hover:text-[#0052CC]">{s.name}</Link>)}
            </div>}
          </div>
          <Link className={linkCls} to="/air-duct-cleaning-cost-houston/">Pricing</Link>
          <Link className={linkCls} to="/about/">About</Link>
          <Link className={linkCls} to="/contact/">Contact</Link>
          <a href="#quote" className="rounded-full bg-[#0052CC] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B2545]">Free Quote</a>
        </nav>
        <button className="p-2 text-[#0B2545] lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={26} /> : <Menu size={26} />}</button>
      </div>
      {open && (
        <nav className="border-t border-[#EBF3FA] bg-white px-4 py-4 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1 text-lg font-semibold text-slate-800">
            <Link className="py-2" to="/">Home</Link>
            {services.map((s) => <Link key={s.path} className="py-2 pl-4 text-base" to={s.path}>{s.name}</Link>)}
            <Link className="py-2" to="/air-duct-cleaning-cost-houston/">Pricing</Link>
            <Link className="py-2" to="/about/">About</Link>
            <Link className="py-2" to="/contact/">Contact</Link>
            <a href="#quote" onClick={() => setOpen(false)} className="mt-2 rounded-xl bg-[#0052CC] px-5 py-3.5 text-center font-bold text-white">Free Quote</a>
          </div>
        </nav>
      )}
    </header>
  );
}
