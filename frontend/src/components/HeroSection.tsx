import { ArrowRight, CalendarDays, MapPin, Compass } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import BlurText from './ui/BlurText';
import Squares from './ui/Squares';
import escuelaImg from '@/assets/optimized/escuela.webp';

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
      className="relative overflow-hidden border-b border-slate-800 bg-slate-950 pt-28 pb-16 text-white sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-28"
    >
      {/* Fondo interactivo de grilla (ReactBits Squares) */}
      <div className="absolute inset-0" aria-hidden="true">
        <Squares
          direction="diagonal"
          speed={0.45}
          squareSize={48}
          borderColor="rgba(148, 163, 184, 0.13)"
          hoverFillColor="rgba(56, 189, 248, 0.18)"
          vignetteColor="rgba(2, 6, 23, 0.92)"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/35"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Lead Column */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="font-mono text-[11px] font-medium uppercase tracking-widest text-slate-400 sm:text-xs"
            >
              E.E.S.T. N°7 &ldquo;Manuel Sadosky&rdquo; &middot; Banfield &middot; Fundada en 1911
            </motion.p>

            <h1
              id="hero-title"
              className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
            >
              <BlurText
                as="span"
                immediate
                text="Educación técnica pública en"
                delay={35}
                stepDuration={0.2}
                animateBy="words"
                direction="top"
                className="inline-flex"
              />{' '}
              <motion.span
                className="inline-block text-sky-300"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.14, ease: 'easeOut' }}
              >
                Programación y Multimedios.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.16, ease: 'easeOut' }}
              className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Secundaria técnica pública y gratuita de la Provincia de Buenos Aires.
              Siete años de formación combinando ciclo básico de taller, laboratorios propios y
              prácticas profesionalizantes en proyectos reales.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2, ease: 'easeOut' }}
              className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button
                asChild
                size="lg"
                className="w-full bg-white font-semibold text-slate-950 transition-transform hover:scale-[1.02] hover:bg-slate-100 sm:w-auto"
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
                className="w-full border-slate-700 bg-slate-950/60 font-semibold text-white backdrop-blur-sm transition-colors hover:border-slate-500 hover:bg-slate-900 hover:text-white sm:w-auto"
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
            </motion.div>

            {/* Verified institutional facts ledger */}
            <motion.dl
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.24, ease: 'easeOut' }}
              className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-6 sm:gap-8"
            >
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
            </motion.dl>
          </div>

          {/* Real School Photography & Enrollment Panel (immediate opacity:1 for optimal LCP) */}
          <motion.div
            initial={{ y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/95 shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <img
                  src={escuelaImg}
                  alt="Edificio de la Escuela de Educación Secundaria Técnica N°7 Manuel Sadosky en Banfield"
                  width={960}
                  height={720}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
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
                      className="h-4 w-4 text-sky-300 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Indicador animado de scroll en escritorio */}
      <motion.button
        type="button"
        onClick={handleScrollToCarreras}
        aria-label="Bajar a la sección de especialidades"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 text-slate-400 transition-colors hover:text-white lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.4 }}
      >
        <span className="block h-9 w-5 rounded-full border-2 border-current p-1" aria-hidden="true">
          <motion.span
            className="block h-1.5 w-1.5 rounded-full bg-current"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          />
        </span>
      </motion.button>
    </section>
  );
};

export default HeroSection;
