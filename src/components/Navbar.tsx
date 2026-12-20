import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, MessageCircle, Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '../lib/utils';
import Logo from './Logo';

const services = [
  { name: 'All Services', path: '/services/' },
  { name: 'Air Duct Cleaning', path: '/air-duct-cleaning-houston/' },
  { name: 'Dryer Vent Cleaning', path: '/dryer-vent-cleaning-houston/' },
  { name: 'HVAC Restoration', path: '/hvac-restoration-houston/' },
  { name: 'Coil Cleaning & Maintenance', path: '/coil-cleaning-houston/' },
  { name: 'Indoor Air Quality Testing', path: '/indoor-air-quality-testing-houston/' },
  { name: 'Commercial Air Duct Cleaning', path: '/commercial-air-duct-cleaning/' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setOpen(false); setDrop(false); setMobileServices(false); }, [location]);

  const norm = (path: string) => (path.endsWith('/') ? path : `${path}/`);
  const isActive = (path: string) => norm(location.pathname) === norm(path);
  const serviceActive = services.some((s) => isActive(s.path));
  const linkCls = (path: string) => cn(
    'text-sm font-medium transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full px-1 py-1',
    isActive(path) ? 'text-blue-600' : 'text-slate-600'
  );

  return (
    <nav className={cn('fixed top-0 left-0 w-full z-50 transition-all duration-300',
      scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-white/60 backdrop-blur-sm py-4')}>
      <div className="container mx-auto px-4 flex items-center justify-between gap-4">
        <Link to="/" aria-label="Apex Duct Cleaning home" className="shrink-0"><Logo /></Link>
        <div className="hidden xl:flex items-center gap-7">
          <Link to="/" className={linkCls('/')}>Home</Link>
          <div className="relative" onMouseLeave={() => setDrop(false)}>
            <button className={cn(linkCls('/services/'), serviceActive && 'text-blue-600 font-semibold', 'flex items-center gap-1')}
              onClick={() => setDrop(!drop)} onMouseEnter={() => setDrop(true)} aria-expanded={drop} aria-haspopup="true">
              Services <ChevronDown size={15} className={cn('transition-transform', drop && 'rotate-180')} />
            </button>
            {drop && (
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                <div className="w-72 rounded-3xl border border-slate-100 bg-white p-2 shadow-2xl shadow-blue-900/10">
                  {services.map((s) => {
                    const active = isActive(s.path);
                    return (
                      <Link key={s.path} to={s.path} aria-current={active ? 'page' : undefined}
                        className={cn('flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm transition-colors hover:bg-blue-50 hover:text-blue-700',
                          active ? 'bg-blue-50 text-blue-600 font-semibold' : 'font-semibold text-slate-700')}>
                        <span className="flex items-center gap-2.5">
                          <span aria-hidden="true" className={cn('h-2 w-2 shrink-0 rounded-full', active ? 'bg-blue-600' : 'bg-transparent')} />
                          {s.name}
                        </span>
                        {active && <Check size={16} aria-hidden="true" className="shrink-0 text-blue-600" />}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          <Link to="/air-duct-cleaning-cost-houston/" className={linkCls('/air-duct-cleaning-cost-houston/')}>Pricing</Link>
          <Link to="/about/" className={linkCls('/about/')}>About</Link>
          <Link to="/contact/" className={linkCls('/contact/')}>Contact</Link>
          <Link to="/contact/#quote-form" className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap hover:bg-blue-700 transition-all hover:shadow-lg active:scale-95">Free Estimate</Link>
          <div className="flex items-center gap-2 border-l border-slate-200 pl-6">
            <MessageCircle className="text-blue-500 shrink-0" size={20} />
            <a href="https://wa.me/16089250728?text=Hello%2C%20I%27m%20interested%20in%20your%20duct%20cleaning%20services"
              target="_blank" rel="noopener noreferrer"
              className="text-slate-800 font-bold whitespace-nowrap hover:text-blue-600 transition-colors">(608) 925-0728</a>
          </div>
        </div>
        <button className="xl:hidden p-2 text-slate-600" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <>
        {open && (
          <div
            className="xl:hidden bg-white/95 backdrop-blur-md border-t border-slate-100 overflow-hidden shadow-lg">
            <div className="container mx-auto px-4 py-6 flex flex-col gap-2">
              <Link to="/" onClick={() => setOpen(false)} className="text-lg font-medium py-2 text-slate-700">Home</Link>
              <button type="button" onClick={() => setMobileServices(!mobileServices)}
                aria-expanded={mobileServices} aria-controls="mobile-services-menu"
                className={cn('flex w-full items-center justify-between py-2 text-left text-lg font-medium transition-colors',
                  serviceActive ? 'text-blue-600 font-semibold' : 'text-slate-700')}>
                Services
                <ChevronDown size={20} aria-hidden="true" className={cn('transition-transform duration-300 motion-reduce:transition-none', mobileServices && 'rotate-180')} />
              </button>
              <div id="mobile-services-menu"
                className={cn('grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none',
                  mobileServices ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                <div className="min-h-0 overflow-hidden">
                  <div className="flex flex-col gap-1 pb-1">
                    {services.map((s) => {
                      const active = isActive(s.path);
                      return (
                        <Link key={s.path} to={s.path} onClick={() => { setOpen(false); setMobileServices(false); }}
                          aria-current={active ? 'page' : undefined} tabIndex={mobileServices ? 0 : -1}
                          className={cn('flex items-center justify-between gap-3 rounded-2xl py-3 pl-4 pr-3 text-base transition-colors',
                            active ? 'bg-blue-50 text-blue-600 font-semibold' : 'font-medium text-slate-600')}>
                          <span className="flex items-center gap-2.5">
                            <span aria-hidden="true" className={cn('h-2 w-2 shrink-0 rounded-full', active ? 'bg-blue-600' : 'bg-transparent')} />
                            {s.name}
                          </span>
                          {active && <Check size={16} aria-hidden="true" className="shrink-0 text-blue-600" />}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
              <Link to="/air-duct-cleaning-cost-houston/" className="text-lg font-medium py-2 text-slate-700">Pricing</Link>
              <Link to="/about/" className="text-lg font-medium py-2 text-slate-700">About</Link>
              <Link to="/contact/" className="text-lg font-medium py-2 text-slate-700">Contact</Link>
              <Link to="/contact/#quote-form" onClick={() => setOpen(false)}
                className="mt-2 bg-blue-600 text-white px-5 py-3.5 rounded-full text-center font-semibold hover:bg-blue-700 transition-all">Free Estimate</Link>
              <div className="flex items-center justify-center gap-2 mt-4 pb-2">
                <MessageCircle className="text-blue-500 shrink-0" size={20} />
                <a href="https://wa.me/16089250728?text=Hello%2C%20I%27m%20interested%20in%20your%20duct%20cleaning%20services"
                  target="_blank" rel="noopener noreferrer" className="text-slate-800 font-bold">(608) 925-0728</a>
              </div>
            </div>
          </div>
        )}
      </>
    </nav>
  );
}
