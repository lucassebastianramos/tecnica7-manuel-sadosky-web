import { motion } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import { viewportOnce } from '@/lib/animations';

import escuela from '@/assets/optimized/escuela.webp';
import entrada from '@/assets/optimized/entrada.webp';
import patioColegio from '@/assets/optimized/patioColegio.webp';
import secretaria1 from '@/assets/optimized/secretaria.webp';
import cocina1 from '@/assets/optimized/cocina.webp';
import biblioteca1 from '@/assets/optimized/biblioteca.webp';
import direccion1 from '@/assets/optimized/direccion.webp';
import teatromalvinas from '@/assets/optimized/teatromalvinas.webp';

const espacios = [
  { src: entrada, title: 'Acceso Principal', area: 'Manuel Acevedo 1864' },
  { src: escuela, title: 'Frente del Edificio', area: 'Sede Banfield' },
  { src: teatromalvinas, title: 'Teatro Malvinas', area: 'Actos y muestras' },
  { src: patioColegio, title: 'Patio Escolar', area: 'Espacio común' },
  { src: biblioteca1, title: 'Biblioteca', area: 'Estudio y consulta' },
  { src: direccion1, title: 'Dirección', area: 'Conducción institucional' },
  { src: secretaria1, title: 'Secretaría', area: 'Inscripciones y atención' },
  { src: cocina1, title: 'Cocina y Comedor', area: 'Servicios escolares' },
];

const TourVirtual = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Instalaciones · Banfield"
        title="Tour"
        highlight="Virtual"
        description="Recorrido fotográfico por los espacios educativos, patios y áreas administrativas de nuestra sede en Manuel Acevedo 1864."
        breadcrumb={[{ label: 'Tour Virtual' }]}
      />

      <div className="container mx-auto py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {espacios.map((item, index) => (
            <motion.figure
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.35, delay: (index % 3) * 0.06, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <img
                  src={item.src}
                  alt={item.title}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 border-t border-border px-4 py-3.5">
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-bold text-foreground sm:text-base">
                    {item.title}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{item.area}</p>
                </div>
                <span className="shrink-0 font-mono text-xs font-medium text-muted-foreground">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TourVirtual;
