import { useState } from 'react';
import { ArrowRight, Building2, Clapperboard, Code2, Compass } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import VocationalTest from './VocationalTest';

interface Orientacion {
  code: string;
  icon: LucideIcon;
  title: string;
  description: string;
  duration: string;
  link: string;
  areas: string[];
  accentBorder: string;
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
  },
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
        <div className="mb-12 max-w-3xl space-y-3">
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
        </div>

        {/* Stage 01: Ciclo Básico */}
        <div className="mb-8 overflow-hidden rounded-xl border border-border bg-card">
          <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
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
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Stage 02: Orientaciones del Ciclo Superior */}
        <div className="mb-12">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Etapa 02 &middot; Orientaciones del Ciclo Superior (4° a 7° año)
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {orientaciones.map((orientacion) => (
              <article
                key={orientacion.title}
                className={`flex h-full flex-col justify-between rounded-xl border border-border border-t-4 ${orientacion.accentBorder} bg-card p-6 transition-shadow hover:shadow-md sm:p-8`}
              >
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
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                  >
                    <span>Explorar plan, perfil y salida laboral</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Vocational Orientation Band */}
        <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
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
        </div>
      </div>

      <VocationalTest open={isTestOpen} onOpenChange={setIsTestOpen} />
    </section>
  );
};

export default CarrerasSection;
