import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Mail, MapPin, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import logo from '../assets/logo.png';

const navLinks = [
  { name: 'Inicio', href: '/' },
  { name: 'Ciclo Básico', href: '/ciclo-basico' },
  { name: 'Programación', href: '/programacion' },
  { name: 'Multimedios', href: '/multimedios' },
  { name: 'Historia', href: '/historia' },
  { name: 'Radio', href: '/radio' },
  { name: 'Centro de Estudiantes', href: '/centro-estudiantes' },
  { name: 'Contacto', href: '/contacto' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const UserNav = () => {
    if (!isAuthenticated || !user) {
      return (
        <Button asChild variant="outline" size="sm" className="border-border font-medium text-foreground hover:bg-secondary">
          <Link to="/login">Ingresar</Link>
        </Button>
      );
    }

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-9 w-9 rounded-full" aria-label="Menú de usuario">
            <Avatar className="h-9 w-9 border border-border">
              <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                {user.email.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none capitalize">{user.role}</p>
              <p className="truncate text-xs leading-none text-muted-foreground">{user.email}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link to="/dashboard" className="flex items-center">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              <span>Panel</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Cerrar sesión</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-white/95 backdrop-blur-md">
      {/* Top institutional utility bar */}
      <div className="bg-slate-950 text-slate-200">
        <div className="container mx-auto flex items-center justify-between gap-4 py-1.5 text-[11px] sm:text-xs">
          <div className="flex min-w-0 items-center gap-4">
            <a
              href="mailto:tecnica7lomasdezamora@abc.gob.ar"
              className="flex min-w-0 items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="truncate">tecnica7lomasdezamora@abc.gob.ar</span>
            </a>
            <a
              href="mailto:eet7lz@yahoo.com.ar"
              className="hidden items-center gap-1.5 transition-colors hover:text-white sm:flex"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span>eet7lz@yahoo.com.ar</span>
            </a>
          </div>
          <div className="hidden items-center gap-1.5 text-slate-300 lg:flex shrink-0">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span>Manuel Acevedo 1864, Banfield (a 4 cuadras de la estación)</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto py-3" aria-label="Navegación principal">
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex min-w-0 items-center gap-2.5 shrink-0">
            <img src={logo} alt="Escudo de la E.E.S.T. N°7" className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 object-contain" />
            <div className="min-w-0">
              <span className="block font-heading text-sm font-bold leading-tight text-foreground sm:text-base">
                E.E.S.T. N°7
              </span>
              <span className="block truncate text-[11px] font-semibold text-primary sm:text-xs">
                &ldquo;Manuel Sadosky&rdquo; &middot; Banfield
              </span>
            </div>
          </Link>

          {/* Desktop navigation (xl+ prevents crowding & horizontal overflow on tablets/laptops) */}
          <div className="hidden xl:flex items-center gap-5">
            <div className="flex items-center gap-4 2xl:gap-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  end={link.href === '/'}
                  className={({ isActive }) =>
                    cn(
                      'link-animated whitespace-nowrap text-[13px] font-medium transition-colors hover:text-primary',
                      isActive ? 'font-semibold text-primary' : 'text-foreground/85'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
            <div className="flex items-center gap-2.5 pl-2 border-l border-border">
              <Button
                asChild
                size="sm"
                className="bg-primary font-semibold text-primary-foreground hover:bg-primary-dark"
              >
                <Link to="/inscripcion">Inscripciones</Link>
              </Button>
              <UserNav />
            </div>
          </div>

          {/* Mobile & Tablet menu button */}
          <div className="flex items-center gap-2 xl:hidden">
            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex bg-primary text-xs font-semibold text-primary-foreground hover:bg-primary-dark"
            >
              <Link to="/inscripcion">Inscripciones</Link>
            </Button>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-white text-foreground transition-colors hover:bg-secondary"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            >
              {isMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet drawer */}
        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div
              id="mobile-navigation"
              key="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="overflow-hidden xl:hidden"
            >
              <div className="mt-3 max-h-[calc(100dvh-6.5rem)] overflow-y-auto border-t border-border pt-3 pb-4">
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.href}
                      end={link.href === '/'}
                      className={({ isActive }) =>
                        cn(
                          'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-primary/10 font-semibold text-primary'
                            : 'text-foreground hover:bg-secondary'
                        )
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>

                <div className="mt-4 flex flex-col gap-2.5 border-t border-border pt-4 sm:flex-row">
                  <Button
                    asChild
                    className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark sm:flex-1"
                  >
                    <Link to="/inscripcion">Inscripciones</Link>
                  </Button>
                  {isAuthenticated && user ? (
                    <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2 sm:flex-1">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Avatar className="h-8 w-8 shrink-0">
                          <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                            {user.email.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold capitalize text-foreground">{user.role}</p>
                          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" onClick={logout} aria-label="Cerrar sesión">
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  ) : (
                    <Button asChild variant="outline" className="w-full border-border font-medium sm:w-auto">
                      <Link to="/login">Ingresar</Link>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
