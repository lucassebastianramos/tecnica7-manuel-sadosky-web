import { Outlet } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PublicLayout = () => (
  <div className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
    <Header />
    <main id="contenido-principal" className="flex-1 min-w-0">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default PublicLayout;
