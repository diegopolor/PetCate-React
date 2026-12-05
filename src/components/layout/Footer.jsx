import { Link } from 'react-router-dom';
import { APP_BRAND, FOOTER_LINKS } from '../../utils/constants';

/**
 * Pie de página consistente y configurable para toda la aplicación.
 */
export function Footer({
  brandName = '🐾 PetCare',
  description = APP_BRAND.footerDescription,
  links = FOOTER_LINKS,
}) {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12 py-6 text-xs text-slate-500">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 font-bold text-slate-700">
          <span>{brandName}</span>
          <span className="text-slate-300">|</span>
          <span className="font-normal text-slate-500">{description}</span>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap gap-4"
        >
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="text-slate-500 hover:text-brand-600 no-underline transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
