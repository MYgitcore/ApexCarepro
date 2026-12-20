import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export const crumbs: Record<string, { label: string; parent?: string }> = {
  '/services/': { label: 'Services' },
  '/air-duct-cleaning-houston/': { label: 'Air Duct Cleaning', parent: 'Services' },
  '/dryer-vent-cleaning-houston/': { label: 'Dryer Vent Cleaning', parent: 'Services' },
  '/hvac-restoration-houston/': { label: 'HVAC Restoration', parent: 'Services' },
  '/coil-cleaning-houston/': { label: 'Coil Cleaning & Maintenance', parent: 'Services' },
  '/indoor-air-quality-testing-houston/': { label: 'Indoor Air Quality Testing', parent: 'Services' },
  '/commercial-air-duct-cleaning/': { label: 'Commercial Air Duct Cleaning', parent: 'Services' },
  '/air-duct-cleaning-cost-houston/': { label: 'Air Duct Cleaning Cost', parent: 'Services' },
  '/about/': { label: 'About' },
  '/contact/': { label: 'Contact' },
  '/privacy/': { label: 'Privacy Policy' },
  '/terms/': { label: 'Terms of Service' },
};

export default function Breadcrumbs({ route, centered = false }: { route: string; centered?: boolean }) {
  const c = crumbs[route];
  if (!c) return null;
  return (
    <nav aria-label="Breadcrumb" className={centered ? 'flex justify-center' : undefined}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-slate-500">
        <li><Link to="/" className="transition-colors hover:text-blue-600">Home</Link></li>
        {c.parent && (
          <li className="flex items-center gap-1.5">
            <ChevronRight size={14} aria-hidden="true" className="text-slate-300" />
            <Link to="/services/" className="transition-colors hover:text-blue-600">{c.parent}</Link>
          </li>
        )}
        <li className="flex items-center gap-1.5">
          <ChevronRight size={14} aria-hidden="true" className="text-slate-300" />
          <span aria-current="page" className="text-blue-600">{c.label}</span>
        </li>
      </ol>
    </nav>
  );
}
