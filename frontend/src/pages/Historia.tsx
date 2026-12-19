import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/PageHeader';
import BlurText from '@/components/ui/BlurText';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';

const hitos = [
  {
    year: '1911',
    title: 'Fundación',
    description:
      'Fundada el 24 de diciembre como Escuela Secundaria de Mujeres "Julia Moreno de Moreno", orientada a la formación en oficios y talleres prácticos.',
  },
  {
    year: '1924',
    title: 'Incorporación institucional',
    description:
      'El 20 de julio, por iniciativa de la presidenta Rosa V., la escuela se incorpora al Consejo Nacional de Mujeres de la Confederación Nacional de Beneficencia.',
  },
  {
    year: '1960',
    title: 'Transformación a E.N.E.T. N°1',
    description:
      'Se actualizan los planes de estudio técnicos y la institución pasa a denominarse Escuela Nacional de Educación Técnica N°1.',
  },
  {
    year: '1965',
    title: 'Sede en Banfield',
    description:
      'Se adquiere la histórica casona de Manuel Acevedo 1864, en Banfield, emplazamiento actual de nuestra escuela.',
  },
  {
    year: '1980',
    title: 'Construcción del edificio actual',
    description:
      'El 21 de marzo el Ministerio de Educación de la Nación asume la obra del nuevo edificio escolar.',
  },
  {
    year: '2000',
    title: 'Consolidación como E.E.S.T. N°7',
    description:
      'Finalización de la obra edilicia y consolidación como Escuela de Educación Secundaria Técnica N°7 "Manuel Sadosky" de Lomas de Zamora.',
  },
];

const Historia = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Desde 1911 · Banfield, Lomas de Zamora"
        title="Nuestra"
        highlight="Historia"
        description="Más de un siglo de educación pública en la región sur, acompañando la evolución de la enseñanza técnica desde los oficios tradicionales hasta la programación y los multimedios."
        breadcrumb={[{ label: 'Historia' }]}
      />

      <div className="container mx-auto space-y-12 py-12 lg:py-16">
        {/* Cita animada con BlurText */}
        <div className="border-l-4 border-primary pl-5 sm:pl-6">
          <BlurText
            text="Más de un siglo formando generaciones con educación técnica pública y compromiso social."
            delay={70}
            stepDuration={0.28}
            animateBy="words"
            direction="top"
            className="font-heading text-lg font-semibold leading-relaxed text-foreground sm:text-xl"
          />
        </div>

        {/* Identidad actual */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 rounded-xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="space-y-4 lg:col-span-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Quiénes somos
            </p>
            <h2 className="font-heading text-2xl font-bold text-foreground">
              E.E.S.T. N°7 &ldquo;Manuel Sadosky&rdquo;
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Nuestra escuela tiene el propósito de brindar a jóvenes de Banfield y Lomas de Zamora una
              formación secundaria técnica integral que combina teoría, talleres especializados y
              práctica profesional real.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Luego de los tres años comunes de Ciclo Básico, los estudiantes eligen su especialidad
              entre <strong className="font-semibold text-foreground">Programación</strong> y{' '}
              <strong className="font-semibold text-foreground">Multimedios</strong>. En el último año
              (7° año) realizan prácticas profesionalizantes en empresas y organismos locales.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-border bg-surface p-5 lg:col-span-4">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Epónimo
              </p>
              <h3 className="font-heading text-lg font-bold text-foreground">
                Dr. Manuel Sadosky
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Matemático, científico y pionero de la computación en la Argentina, referente de la
                educación pública y el desarrollo tecnológico nacional.
              </p>
            </div>
            <p className="mt-4 border-t border-border pt-3 font-mono text-xs text-muted-foreground">
              Manuel Acevedo 1864 &middot; Banfield
            </p>
          </div>
        </motion.section>

        {/* Cronología editorial con animación escalonada */}
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Línea de tiempo · 1911 — Presente
            </p>
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Hitos de nuestra trayectoria
            </h2>
          </div>

          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="divide-y divide-border rounded-xl border border-border bg-card"
          >
            {hitos.map((hito) => (
              <motion.li
                key={hito.year}
                variants={staggerItem}
                className="grid gap-2 p-5 transition-colors hover:bg-surface/40 sm:grid-cols-[6rem_1fr] sm:gap-6 sm:p-6"
              >
                <span className="font-mono text-xl font-bold text-primary sm:text-2xl">
                  {hito.year}
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-heading text-lg font-bold text-foreground">{hito.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {hito.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </section>

        {/* Relato histórico detallado */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border bg-card p-6 sm:p-8"
        >
          <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
            Reseña histórica
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-3">
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Los primeros años (1911–1959)
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                La institución nació el 24 de diciembre de 1911 como Escuela Secundaria de Mujeres
                &ldquo;Julia Moreno de Moreno&rdquo;, con talleres prácticos de cocina, planchado,
                corte y confección. Con el tiempo incorporó lencería, florería, encajes, arte y música.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                El 20 de julio de 1924 se incorporó al Consejo Nacional de Mujeres de la Confederación
                Nacional de Beneficencia, y en 1937 sumó disciplinas administrativas como taquigrafía,
                mecanografía y lectura selecta.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Modernización y sede actual (1960–Presente)
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                En 1960 se transformaron los planes de estudio y pasó a ser E.N.E.T. N°1. Cinco años
                después se adquirió la antigua casona de Manuel Acevedo 1864 en Banfield, sede en la
                que continúa funcionando hasta hoy.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                El 21 de marzo de 1980 el Ministerio de Educación de la Nación inició la construcción
                del nuevo edificio, completado tras veinte años para dar lugar a la actual E.E.S.T.
                N°7 de Lomas de Zamora.
              </p>
            </div>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                Conocé la propuesta actual de la escuela
              </h2>
              <p className="text-sm text-muted-foreground">
                Explorá nuestras especialidades técnicas o las instalaciones en el recorrido virtual.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <Button asChild className="bg-primary font-semibold text-primary-foreground hover:bg-primary-dark">
                <Link to="/programacion">
                  Programación <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-border bg-card font-semibold">
                <Link to="/multimedios">Multimedios</Link>
              </Button>
              <Button asChild variant="outline" className="border-border bg-card font-semibold">
                <Link to="/tour-virtual">Tour Virtual</Link>
              </Button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Historia;
