import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';
import fotoalumnos from '@/assets/optimized/fotoalumnos.webp';

const institutionalPillars = [
  {
    number: '01',
    title: 'Talleres y laboratorios propios desde 1° año',
    description:
      'Equipamiento informático, herramientas de taller, estudio de producción audiovisual y radio escolar integrados al cursado semanal.',
  },
  {
    number: '02',
    title: 'Aprendizaje basado en proyectos reales',
    description:
      'El Ciclo Superior simula entornos profesionales: formato de consultora de software en Programación y producción comunicacional en Multimedios.',
  },
  {
    number: '03',
    title: 'Prácticas Profesionalizantes en 7° año',
    description:
      'Pasantías educativas supervisadas en organizaciones y empresas locales como BACOPE S.A., CreaPack, EGEO, Hangar y la Municipalidad de Lomas de Zamora.',
  },
  {
    number: '04',
    title: 'Título Técnico Oficial con validez nacional',
    description:
      'Certificación otorgada por la Dirección General de Cultura y Educación (DGCyE) de la Provincia de Buenos Aires, habilitante para inserción laboral y estudios superiores.',
  },
  {
    number: '05',
    title: 'Educación pública y gratuita en Banfield desde 1911',
    description:
      'Más de un siglo de historia institucional en Lomas de Zamora, con comunidad activa, centro de estudiantes y muestras técnicas anuales.',
  },
];

const FeaturesSection = () => {
  return (
    <section
      id="institucional"
      className="border-b border-border bg-surface py-16 lg:py-24"
      aria-labelledby="features-title"
    >
      <div className="container mx-auto">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column + Real Photo */}
          <motion.div
            className="min-w-0 space-y-6 lg:col-span-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                02 &middot; Identidad Institucional
              </p>
              <h2
                id="features-title"
                className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
              >
                Por qué elegir la Técnica N°7 &ldquo;Manuel Sadosky&rdquo;
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Formación secundaria técnica centrada en la práctica, el trabajo en equipo y el
                vínculo directo con la comunidad productiva de la región sur.
              </p>
            </div>

            <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <img
                  src={fotoalumnos}
                  alt="Estudiantes de la E.E.S.T. N°7 Manuel Sadosky en actividad escolar"
                  width={800}
                  height={363}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
                Estudiantes de la E.E.S.T. N°7 en actividades de formación técnica y proyectos comunitarios.
              </figcaption>
            </figure>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark sm:w-auto"
              >
                <Link to="/historia">
                  <span>Conocer nuestra historia</span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full border-border bg-card font-semibold text-foreground hover:bg-secondary sm:w-auto"
              >
                <Link to="/bolsa-trabajo">Pasantías y Bolsa de Trabajo</Link>
              </Button>
            </div>
          </motion.div>

          {/* Right Structured Ledger with staggered reveal */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              className="divide-y divide-border rounded-xl border border-border bg-card shadow-sm"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {institutionalPillars.map((pillar) => (
                <motion.article
                  key={pillar.number}
                  variants={staggerItem}
                  className="grid gap-3 p-5 transition-colors hover:bg-surface/40 sm:grid-cols-[3.5rem_1fr] sm:gap-4 sm:p-6"
                >
                  <span className="font-mono text-sm font-semibold text-primary">
                    {pillar.number}
                  </span>
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="font-heading text-lg font-bold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
