import { Mail, MapPin, Facebook, Instagram, Youtube, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/optimized/escudotec.webp';

const Footer = () => {
  const especialidades = [
    { name: 'Ciclo Básico Técnico', href: '/ciclo-basico' },
    { name: 'Técnico en Programación', href: '/programacion' },
    { name: 'Técnico en Multimedios', href: '/multimedios' },
    { name: 'Inscripciones', href: '/inscripcion' },
  ];

  const linksUtiles = [
    { name: 'Noticias y Novedades', href: '/noticias' },
    { name: 'Calendario Escolar ABC', href: '/calendario-academico' },
    { name: 'Centro de Estudiantes', href: '/centro-estudiantes' },
    { name: 'Radio Escolar', href: '/radio' },
    { name: 'Bolsa de Trabajo y Pasantías', href: '/bolsa-trabajo' },
    { name: 'Reglamento Interno (AIC)', href: '/reglamento-interno' },
    { name: 'Campus Virtual', href: '/campus-virtual' },
    { name: 'Biblioteca Digital', href: '/biblioteca-digital' },
  ];

  const redesSociales = [
    { icon: Instagram, name: 'Instagram (@tecnica7ldz)', href: 'https://www.instagram.com/tecnica7ldz/' },
    { icon: Facebook, name: 'Facebook', href: 'https://www.facebook.com/tecnica7.banfield.3' },
    { icon: Youtube, name: 'YouTube', href: 'https://www.youtube.com/@Tecnica7Banfield' },
  ];

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-200">
      <div className="container mx-auto py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* School Identity */}
          <div className="space-y-6 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1.5">
                <img src={logo} alt="Escudo E.E.S.T. N°7" width={48} height={46} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-white leading-tight">
                  E.E.S.T. N°7 &ldquo;Manuel Sadosky&rdquo;
                </h3>
                <p className="font-mono text-xs text-slate-400">Banfield &middot; Lomas de Zamora &middot; Est. 1911</p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Escuela de Educación Secundaria Técnica pública y gratuita de la Provincia de Buenos Aires.
              Formación técnica de 7 años orientada al desarrollo de software y la producción multimedial.
            </p>

            <div className="flex items-center gap-2.5">
              {redesSociales.map((red) => (
                <a
                  key={red.name}
                  href={red.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white"
                  aria-label={red.name}
                >
                  <red.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Especialidades */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Propuesta
            </h4>
            <ul className="space-y-2.5 text-sm">
              {especialidades.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Enlaces Útiles */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Institucional
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 text-sm">
              {linksUtiles.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Secretaría y Contacto
            </h4>
            <div className="space-y-3.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">Manuel Acevedo 1864, Banfield</p>
                  <p className="text-xs text-slate-400">Provincia de Buenos Aires (a 4 cuadras de la estación)</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <div className="min-w-0 space-y-1 text-xs">
                  <a
                    href="mailto:tecnica7lomasdezamora@abc.gob.ar"
                    className="block break-all text-slate-300 transition-colors hover:text-white sm:break-normal"
                  >
                    tecnica7lomasdezamora@abc.gob.ar
                  </a>
                  <a
                    href="mailto:eet7lz@yahoo.com.ar"
                    className="block break-all text-slate-300 transition-colors hover:text-white sm:break-normal"
                  >
                    eet7lz@yahoo.com.ar
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Horarios de Secretaría
              </p>
              <p className="mt-1 text-xs text-slate-200">Lunes a Viernes &middot; 07:30 a 18:00 hs</p>
              <p className="text-xs text-slate-500">Sábados y Domingos: Cerrado</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-900">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-6 pb-20 text-xs text-slate-400 md:flex-row md:pb-6 lg:pr-20">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} E.E.S.T. N°7 &ldquo;Manuel Sadosky&rdquo; &mdash; Banfield, Provincia de Buenos Aires.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/politica-de-privacidad" className="transition-colors hover:text-white">
              Política de Privacidad
            </Link>
            <Link to="/terminos-de-uso" className="transition-colors hover:text-white">
              Términos de Uso
            </Link>
            <Link to="/sistema-gestion" className="transition-colors hover:text-white">
              Sistema de Gestión
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
