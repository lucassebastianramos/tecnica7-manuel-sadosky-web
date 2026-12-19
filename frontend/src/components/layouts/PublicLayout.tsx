import { Outlet } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PublicLayout = () => (
  <div className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
    <a
      href="#contenido-principal"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
    >
      Saltar al contenido principal
    </a>
    <Header />
    <main id="contenido-principal" className="flex-1 min-w-0">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default PublicLayout;
