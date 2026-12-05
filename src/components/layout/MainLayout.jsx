import { Outlet } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { FOOTER_LINKS, NAV_ITEMS } from '../../utils/constants';
import { canAccessPath } from '../../utils/routeAccess';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

/**
 * Layout principal compartido que envuelve Navbar, contenido de ruta y Footer.
 * Muestra al usuario autenticado, ofrece cerrar sesión y filtra los enlaces
 * según la política de acceso (la protección real la aplican las rutas).
 */
export function MainLayout({ navbarProps, footerProps }) {
  const { user, logout } = useAuth();
  const isVisible = item => canAccessPath(item.to, user);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        sessionUser={user}
        onLogout={logout}
        navItems={NAV_ITEMS.filter(isVisible)}
        {...navbarProps}
      />
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-3 py-4 sm:px-6 sm:py-6">
        <Outlet />
      </main>
      <Footer links={FOOTER_LINKS.filter(isVisible)} {...footerProps} />
    </div>
  );
}
