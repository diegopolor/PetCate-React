import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

/**
 * Layout principal compartido que envuelve Navbar, contenido de ruta y Footer.
 */
export function MainLayout({ navbarProps, footerProps }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar {...navbarProps} />
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-3 py-4 sm:px-6 sm:py-6">
        <Outlet />
      </main>
      <Footer {...footerProps} />
    </div>
  );
}
