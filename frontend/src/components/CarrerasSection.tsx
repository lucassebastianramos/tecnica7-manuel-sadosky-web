import { lazy, Suspense, useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { ArrowRight, BookOpen, Building2, Clapperboard, Code2, Compass } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss3,
  SiPhp,
  SiArduino,
  SiAdobephotoshop,
  SiAdobepremierepro,
  SiFigma,
  SiTailwindcss,
} from 'react-icons/si';
import LogoLoop from '@/components/ui/LogoLoop';
import { fadeUp, viewportOnce } from '@/lib/animations';
import { cn } from '@/lib/utils';

const VocationalTest = lazy(() => import('./VocationalTest'));

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor: string;
}

const SpotlightCard = ({ children, className, spotlightColor }: SpotlightCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const handleMouseEnter = () => {
    rectRef.current = ref.current?.getBoundingClientRect() ?? null;
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = rectRef.current ?? element.getBoundingClientRect();
    rectRef.current = rect;
    element.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    element.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
  };

  return (
    <div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('group relative h-full overflow-hidden rounded-xl', className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${spotlightColor}, transparent 50%)`,
        }}
      />
      {children}
    </div>
  );
};

interface Orientacion {
  code: string;
  icon: LucideIcon;
  title: string;
  description: string;
  duration: string;
  link: string;
  areas: string[];
  accentBorder: string;
  spotlightColor: string;
}

const orientaciones: Orientacion[] = [
  {
    code: 'ORIENTACIÓN A',
    icon: Code2,
    title: 'Técnico en Programación',
    description:
      'Desarrollo de software, aplicaciones web, bases de datos y sistemas de gestión. Formación orientada a proyectos bajo formato de consultora, combinando lógica, seguridad informática y hardware.',
    duration: '4° a 7° año · 4 años',
    link: '/programacion',
    areas: ['C# / .NET', 'SQL', 'JavaScript & React', 'Python', 'PHP', 'Arduino y Redes'],
    accentBorder: 'border-t-primary',
    spotlightColor: 'rgba(23, 64, 139, 0.09)',
  },
  {
    code: 'ORIENTACIÓN B',
    icon: Clapperboard,
    title: 'Técnico en Multimedios',
    description:
      'Producción audiovisual integral, diseño gráfico, guión, animación, fotografía y sonido. Trabajo en estudio y radio escolar con equipamiento de cámaras, micrófonos y edición digital.',
    duration: '4° a 7° año · 4 años',
    link: '/multimedios',
    areas: ['Realización Audiovisual', 'Diseño Gráfico', 'Guión', 'Animación', 'Audio y Radio', 'Medios Digitales'],
    accentBorder: 'border-t-accent',
    spotlightColor: 'rgba(18, 103, 145, 0.10)',
  },
];

const techLogos = [
  { node: <SiHtml5 className="text-slate-600 transition-colors hover:text-primary" />, title: 'HTML5' },
  { node: <SiCss3 className="text-slate-600 transition-colors hover:text-primary" />, title: 'CSS3' },
  { node: <SiJavascript className="text-slate-600 transition-colors hover:text-primary" />, title: 'JavaScript' },
  { node: <SiTypescript className="text-slate-600 transition-colors hover:text-primary" />, title: 'TypeScript' },
  { node: <SiReact className="text-slate-600 transition-colors hover:text-primary" />, title: 'React' },
  { node: <SiTailwindcss className="text-slate-600 transition-colors hover:text-primary" />, title: 'Tailwind CSS' },
  { node: <SiPython className="text-slate-600 transition-colors hover:text-primary" />, title: 'Python' },
  { node: <SiPhp className="text-slate-600 transition-colors hover:text-primary" />, title: 'PHP' },
  { node: <SiArduino className="text-slate-600 transition-colors hover:text-primary" />, title: 'Arduino' },
  { node: <SiAdobephotoshop className="text-slate-600 transition-colors hover:text-primary" />, title: 'Photoshop' },
  { node: <SiAdobepremierepro className="text-slate-600 transition-colors hover:text-primary" />, title: 'Premiere Pro' },
  { node: <SiFigma className="text-slate-600 transition-colors hover:text-primary" />, title: 'Figma' },
];

const CarrerasSection = () => {
  const [isTestOpen, setIsTestOpen] = useState(false);

  return (
    <section
      id="carreras"
      className="border-b border-border bg-background py-16 lg:py-24"
      aria-labelledby="carreras-title"
    >
      <div className="container mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          className="mb-12 max-w-3xl space-y-3"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            01 &middot; Plan de Estudios
          </p>
          <h2
            id="carreras-title"
            className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Estructura curricular de 7 años
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            La trayectoria técnica se organiza en dos etapas: un Ciclo Básico común de 3 años
            y un Ciclo Superior de 4 años donde cada estudiante elige su tecnicatura.
          </p>
        </motion.div>

        {/* Stage 01: Ciclo Básico with SpotlightCard */}
        <motion.div
          className="mb-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <SpotlightCard
            spotlightColor="rgba(23, 64, 139, 0.08)"
            className="border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="relative grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
              <div className="min-w-0 space-y-3 lg:col-span-9">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    Etapa 01 &middot; 1° a 3° año
                  </span>
                  <span className="rounded bg-secondary px-2.5 py-0.5 font-mono text-xs font-medium text-secondary-foreground">
                    3 años &middot; Común
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground">
                  Ciclo Básico Técnico
                </h3>
                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Formación general y talleres específicos desde el primer año. Priorizamos la
                  metodología de taller —<strong className="font-semibold text-foreground">hacer y reflexionar sobre lo que se hace</strong>—
                  acercando a los estudiantes a las disciplinas tecnológicas y audiovisuales de la escuela.
                </p>
              </div>
              <div className="lg:col-span-3 lg:flex lg:justify-end">
                <Button asChild variant="outline" className="w-full border-border font-semibold hover:border-primary hover:bg-primary hover:text-primary-foreground sm:w-auto">
                  <Link to="/ciclo-basico">
                    <span>Ver Ciclo Básico</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Stage 02: Orientaciones del Ciclo Superior with SpotlightCard + subtle lift */}
        <div className="mb-12">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Etapa 02 &middot; Orientaciones del Ciclo Superior (4° a 7° año)
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {orientaciones.map((orientacion, index) => (
              <motion.div
                key={orientacion.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                transition={{ duration: 0.35, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={orientacion.spotlightColor}
                  className={`border border-border border-t-4 ${orientacion.accentBorder} bg-card shadow-sm transition-shadow hover:shadow-md`}
                >
                  <article className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          <orientacion.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                          {orientacion.code}
                        </span>
                        <span className="font-mono text-xs font-medium text-muted-foreground">
                          {orientacion.duration}
                        </span>
                      </div>

                      <h4 className="font-heading text-2xl font-bold text-foreground">
                        {orientacion.title}
                      </h4>

                      <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {orientacion.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {orientacion.areas.map((area) => (
                          <span
                            key={area}
                            className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground/85"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-border pt-5">
                      <Link
                        to={orientacion.link}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                      >
                        <span>Explorar plan, perfil y salida laboral</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Vocational Orientation Band */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Orientación Vocacional</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                ¿Todavía no decidiste entre Programación y Multimedios?
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Respondé nuestro cuestionario interactivo de afinidad o coordiná una consulta
                con la Secretaría escolar para conocer los talleres.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <Button
                type="button"
                size="lg"
                className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark sm:w-auto"
                onClick={() => setIsTestOpen(true)}
              >
                Hacer Test Vocacional
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-border bg-card font-semibold text-foreground hover:bg-secondary sm:w-auto"
              >
                <Link to="/contacto">Consultar en Secretaría</Link>
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Carrusel de herramientas y tecnologías enseñadas en talleres (LogoLoop) */}
        <div className="mt-14 pt-6">
          <p className="mb-6 flex items-center justify-center gap-2 text-center font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tecnologías y herramientas de Programación y Multimedios</span>
          </p>
          <LogoLoop
            logos={techLogos}
            speed={55}
            direction="left"
            logoHeight={34}
            gap={44}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutColor="hsl(216 25% 98%)"
            ariaLabel="Tecnologías y herramientas que se enseñan en los talleres"
          />
        </div>
      </div>

      {isTestOpen && (
        <Suspense fallback={null}>
          <VocationalTest open={isTestOpen} onOpenChange={setIsTestOpen} />
        </Suspense>
      )}
    </section>
  );
};

export default CarrerasSection;
