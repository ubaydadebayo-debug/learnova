import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar, { MobileMenu } from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar open={menuOpen} onOpenChange={setMenuOpen} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main key={pathname} className="animate-page-enter flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}