import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/PageHeader';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';
import horariosCicloBasico from '@/assets/Horarios ciclo basico (4).xlsx';

const ejesCicloBasico = [
  {
    num: '01',
    title: 'Común a todas las especialidades',
    description:
      'Formación base común que garantiza la movilidad de estudiantes entre escuelas técnicas de la Provincia de Buenos Aires.',
  },
  {
    num: '02',
    title: 'Estrategia didáctica de taller',
    description:
      'Metodología práctica donde se prioriza el hacer, el trabajo colaborativo y la reflexión sobre cada experiencia.',
  },
  {
    num: '03',
    title: 'Articulación hacia el Ciclo Superior',
    description:
      'En 3° año los saberes técnicos se vinculan directamente con las especialidades de Programación y Multimedios.',
  },
];

const CicloBasico = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="1° a 3° Año · Formación Común"
        title="Ciclo"
        highlight="Básico Técnico"
        description="Los primeros 3 años de formación secundaria técnica común a todas las especialidades, donde priorizamos el hacer y reflexionar sobre lo que se hace."
        breadcrumb={[{ label: 'Ciclo Básico' }]}
      />

      <div className="container mx-auto space-y-10 py-12 lg:py-16">
        {/* Saber Hacer & Metodología */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 lg:grid-cols-2"
        >
          <motion.article variants={staggerItem} className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Estructura · 7 años
            </p>
            <h2 className="font-heading text-2xl font-bold text-foreground">Saber Hacer</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              La Escuela de Educación Secundaria Técnica ofrece una trayectoria obligatoria de siete
              años organizada en dos ciclos: el <strong className="font-semibold text-foreground">Ciclo Básico</strong>,
              de tres años de duración y común a todas las tecnicaturas, y el{' '}
              <strong className="font-semibold text-foreground">Ciclo Superior</strong>, de cuatro años orientado a la especialidad elegida.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              En nuestra institución las orientaciones son{' '}
              <strong className="font-semibold text-primary">Programación</strong> y{' '}
              <strong className="font-semibold text-primary">Multimedios</strong>. Al finalizar, cada estudiante
              recibe el título oficial de Técnico en el área ocupacional elegida.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Conforme a la normativa vigente de la Provincia de Buenos Aires, los ciclos básicos
              acercan a los estudiantes a las especialidades de la escuela desde el inicio de su formación.
            </p>
          </motion.article>

          <motion.article variants={staggerItem} className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Enfoque pedagógico
            </p>
            <h2 className="font-heading text-2xl font-bold text-foreground">Metodología de Taller</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Los contenidos de la Formación Técnica Específica del Ciclo Básico se organizan en
              módulos que utilizan preponderantemente la estrategia didáctica de taller, priorizando el{' '}
              <strong className="font-semibold text-foreground">hacer y el reflexionar sobre lo que se hace</strong>.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Aunque los aprendizajes resulten individuales, el{' '}
              <strong className="font-semibold text-foreground">aprender con el otro</strong> constituye la clave
              motivacional, metodológica y organizacional desde donde se diseñan y desarrollan las actividades.
            </p>
          </motion.article>
        </motion.div>

        {/* Ejes clave — ledger de 3 columnas sobrio */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="divide-y divide-border rounded-xl border border-border bg-card md:grid md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {ejesCicloBasico.map((eje) => (
            <motion.div key={eje.num} variants={staggerItem} className="space-y-2.5 p-6 sm:p-7">
              <span className="font-mono text-xs font-semibold text-primary">{eje.num}</span>
              <h3 className="font-heading text-lg font-bold text-foreground">{eje.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{eje.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Descarga de Horarios */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Download className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="font-heading text-lg font-bold text-foreground sm:text-xl">
                  Horarios del Ciclo Básico
                </h2>
                <p className="text-sm text-muted-foreground">
                  Descargá la planilla actualizada con el cronograma de materias y talleres (.xlsx).
                </p>
              </div>
            </div>
            <Button asChild className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark sm:w-auto">
              <a href={horariosCicloBasico} download="Horarios Ciclo Básico.xlsx">
                <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                Descargar Horarios
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Continuidad Educativa */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                Continuidad hacia el Ciclo Superior
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Al completar 3° año, podés elegir entre nuestras dos especialidades técnicas de 4 años
                con título oficial de validez nacional.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <Button asChild className="bg-primary font-semibold text-primary-foreground hover:bg-primary-dark">
                <Link to="/programacion">
                  Programación <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-border font-semibold hover:bg-secondary">
                <Link to="/multimedios">Multimedios</Link>
              </Button>
              <Button asChild variant="outline" className="border-border font-semibold hover:bg-secondary">
                <Link to="/inscripcion">Inscripciones</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CicloBasico;
