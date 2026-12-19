import { ArrowRight, CalendarDays, MapPin, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import escuelaImg from '@/assets/escuela.jpeg';

const HeroSection = () => {
  const nextYear = new Date().getFullYear() + 1;

  const handleScrollToCarreras = () => {
    const section = document.getElementById('carreras');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="border-b border-slate-800 bg-slate-950 pt-28 pb-14 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-24"
    >
      <div className="container mx-auto">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Lead Column */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-slate-400 sm:text-xs">
              E.E.S.T. N°7 &ldquo;Manuel Sadosky&rdquo; &middot; Banfield &middot; Fundada en 1911
            </p>

            <h1
              id="hero-title"
              className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
            >
              Educación técnica pública en{' '}
              <span className="text-sky-300">Programación y Multimedios</span>.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Secundaria técnica pública y gratuita de la Provincia de Buenos Aires.
              Siete años de formación combinando ciclo básico de taller, laboratorios propios y
              prácticas profesionalizantes en proyectos reales.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                size="lg"
                className="w-full bg-white font-semibold text-slate-950 hover:bg-slate-100 sm:w-auto"
              >
                <Link to="/inscripcion">
                  <span>Inscripciones {nextYear}</span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>

              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={handleScrollToCarreras}
                className="w-full border-slate-700 bg-transparent font-semibold text-white hover:border-slate-500 hover:bg-slate-900 hover:text-white sm:w-auto"
              >
                Conocé las especialidades
              </Button>

              <Link
                to="/tour-virtual"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white sm:justify-start"
              >
                <Compass className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Recorrido virtual</span>
              </Link>
            </div>

            {/* Verified institutional facts ledger */}
            <dl className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-6 sm:gap-8">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Trayectoria
                </dt>
                <dd className="mt-1 font-heading text-lg font-bold text-white sm:text-2xl">
                  Desde 1911
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Duración
                </dt>
                <dd className="mt-1 font-heading text-lg font-bold text-white sm:text-2xl">
                  7 años
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Título
                </dt>
                <dd className="mt-1 font-heading text-lg font-bold text-white sm:text-2xl">
                  Oficial PBA
                </dd>
              </div>
            </dl>
          </div>

          {/* Real School Photography & Enrollment Panel */}
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <img
                  src={escuelaImg}
                  alt="Edificio de la Escuela de Educación Secundaria Técnica N°7 Manuel Sadosky en Banfield"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent px-4 py-3">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-slate-200">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                    <span>Manuel Acevedo 1864, Banfield &middot; A 4 cuadras de la estación</span>
                  </p>
                </div>
              </div>

              <div className="divide-y divide-slate-800 p-5">
                <div className="flex items-center justify-between gap-4 pb-3.5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                      Próximo ingreso
                    </p>
                    <h2 className="font-heading text-base font-bold text-white sm:text-lg">
                      Ciclo Lectivo {nextYear}
                    </h2>
                  </div>
                  <CalendarDays className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-2 gap-3 py-3.5 text-xs">
                  <div>
                    <span className="block text-slate-400">Modalidad</span>
                    <span className="font-medium text-slate-100">Presencial &middot; Pública</span>
                  </div>
                  <div>
                    <span className="block text-slate-400">Turnos</span>
                    <span className="font-medium text-slate-100">Mañana y Tarde</span>
                  </div>
                </div>

                <div className="pt-3.5">
                  <Link
                    to="/inscripcion"
                    className="group inline-flex w-full items-center justify-between rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-800"
                  >
                    <span>Ver requisitos y planilla oficial</span>
                    <ArrowRight
                      className="h-4 w-4 text-sky-300 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
