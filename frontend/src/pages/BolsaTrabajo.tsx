import { motion } from 'framer-motion';
import { Building2, Code2, Film, Handshake } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';

const pasantias = [
  { name: 'BACOPE S.A.', description: 'Fabricación de equipos de refrigeración.' },
  { name: 'Hangar', description: 'Centro de servicios para mantenimiento de vehículos.' },
  { name: 'CreaPack', description: 'Soluciones de packaging industrial.' },
  { name: 'EGEO', description: 'Equipamiento e instrumental odontológico.' },
  { name: 'Municipalidad de Lomas de Zamora', description: 'Gestión pública y proyectos comunitarios.' },
];

const opportunities = [
  {
    icon: Building2,
    title: 'Pasantías Educativas (7° Año)',
    description:
      'Los estudiantes del último año realizan prácticas profesionalizantes en empresas y organismos de la región, aplicando los saberes técnicos en entornos reales.',
  },
  {
    icon: Code2,
    title: 'Inserción para Programación',
    description:
      'Articulación con programas de capacitación tecnológica como Oracle ONE y espacios de vinculación con empresas del sector de software.',
  },
  {
    icon: Handshake,
    title: 'Visitas y Colaboraciones',
    description:
      'Encuentros formativos, charlas técnicas con organizaciones como Junior Achievement / Oracle y proyectos comunitarios junto al municipio.',
  },
  {
    icon: Film,
    title: 'Emprendimientos y Trabajo Independiente',
    description:
      'Formación orientada a proyectos propios de desarrollo web, software a medida, diseño gráfico y producción audiovisual.',
  },
];

const BolsaTrabajo = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Prácticas Profesionalizantes y Egresados"
        title="Bolsa de"
        highlight="Trabajo"
        description="Pasantías educativas de 7° año, vinculación con organizaciones locales y oportunidades de desarrollo profesional para estudiantes y egresados."
        breadcrumb={[{ label: 'Bolsa de Trabajo' }]}
      />

      <div className="container mx-auto space-y-12 py-12 lg:py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {opportunities.map((opp) => (
            <motion.article
              key={opp.title}
              variants={staggerItem}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl border border-border bg-card p-6 space-y-3 transition-shadow hover:shadow-md sm:p-7"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <opp.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-xl font-bold text-foreground">{opp.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {opp.description}
              </p>
            </motion.article>
          ))}
        </motion.div>

        {/* Empresas y organismos con pasantías */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="mb-6 space-y-1.5 border-b border-border pb-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Convenios y prácticas
            </p>
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              Organizaciones y empresas de pasantías
            </h2>
          </div>

          <ul className="divide-y divide-border">
            {pasantias.map((org) => (
              <li key={org.name} className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <span className="font-heading font-bold text-foreground">{org.name}</span>
                <span className="text-sm text-muted-foreground">{org.description}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </div>
  );
};

export default BolsaTrabajo;
