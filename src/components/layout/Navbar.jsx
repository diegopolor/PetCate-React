import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import { APP_BRAND, NAV_ITEMS } from '../../utils/constants';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { UserSessionBadge } from '../common/UserSessionBadge';
import { Badge } from '../ui/Badge';

/**
 * Barra de navegación principal de PetCare, configurable mediante props.
 */
export function Navbar({
  brand = APP_BRAND,
  navItems = NAV_ITEMS,
  sessionUser = null,
  onLogout,
  showNavigation = true,
  showLanguageSwitcher = true,
}) {
  const { t } = useTranslation();
  const slogan = brand.sloganKey ? t(brand.sloganKey) : brand.slogan;

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-[1280px] mx-auto px-4 py-3 md:px-6 flex flex-wrap items-center justify-between gap-3 md:gap-4">
        <Link to="/" className="flex items-center gap-3 no-underline">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-xl shadow-md shadow-brand-500/20">
            🐾
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 leading-tight">
                {brand.name}
                <span className="text-brand-600">{brand.highlight}</span>
              </span>
              {brand.tag ? <Badge variant="brandTag">{brand.tag}</Badge> : null}
            </div>
            {slogan ? (
              <p className="hidden md:block text-[11px] text-slate-500">
                {slogan}
              </p>
            ) : null}
          </div>
        </Link>

        {showNavigation && navItems.length > 0 ? (
          <nav
            aria-label={t('nav.ariaLabel')}
            className="w-full md:w-auto order-3 md:order-none mt-1 md:mt-0 flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl overflow-x-auto max-w-full"
          >
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap flex items-center gap-1.5 no-underline transition-all ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`
                }
              >
                {item.icon ? <span>{item.icon}</span> : null}
                <span>{item.labelKey ? t(item.labelKey) : item.label}</span>
              </NavLink>
            ))}
          </nav>
        ) : null}

        <div className="flex items-center gap-3">
          {showLanguageSwitcher ? <LanguageSwitcher /> : null}
          <UserSessionBadge user={sessionUser} />
          {sessionUser && onLogout ? (
            <button
              type="button"
              onClick={onLogout}
              className="text-xs font-bold text-slate-600 hover:text-rose-600 bg-transparent border border-slate-300 rounded-xl px-3 py-1.5 cursor-pointer transition-colors"
            >
              {t('nav.logout')}
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
}
