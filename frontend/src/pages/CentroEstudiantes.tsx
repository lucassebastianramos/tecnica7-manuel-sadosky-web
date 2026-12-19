import { ArrowUpRight, Calendar, Users, Vote, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import UnidosPorLaLibertad from '@/assets/optimized/UnidosPorLaLibertad.webp';
import CrearMasLibertad from '@/assets/optimized/CrearLibertad.webp';
import LapizNegroFoto from '@/assets/optimized/LapizNegro.webp';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/PageHeader';
import { staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';

interface StudentCenterItem {
  period: string;
  name: string;
  president: string;
  image?: string;
  status: string;
  isUpcoming?: boolean;
  description?: string;
}

const studentCenters: StudentCenterItem[] = [
  {
    period: '2026-2027',
    name: 'Próxima Lista / Gestión',
    president: 'A definir (Próximas Elecciones)',
    status: 'Próxima Convocatoria',
    isUpcoming: true,
    description:
      'Ciclo 2026-2027 en proceso de renovación de autoridades estudiantiles y conformación de listas.',
  },
  {
    period: '2025-2026',
    name: 'Lápiz Negro',
    president: 'Juan Ignacio Darias',
    image: LapizNegroFoto,
    status: 'Mandato finalizado en 2026',
    description: 'Gestión con mandato concluido en 2026.',
  },
  {
    period: '2024-2025',
    name: 'Crear + Libertad',
    president: 'Lucas Ramos',
    image: CrearMasLibertad,
    status: 'Mandato cumplido',
  },
  {
    period: '2023-2024',
    name: 'Unidos por la Libertad',
    president: 'Lucas Ramos',
    image: UnidosPorLaLibertad,
    status: 'Mandato cumplido',
  },
  {
    period: '2022-2023',
    name: 'Avance Estudiantil',
    president: 'Luz Roggerone',
    status: 'Mandato cumplido',
    description: 'Gestión estudiantil histórica (registro de archivo sin fotografía conservada).',
  },
];

const CentroEstudiantes = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Participación Estudiantil"
        title="Centro de"
        highlight="Estudiantes"
        description="Registro institucional de las conducciones estudiantiles y espacios de representación democrática de la E.E.S.T. N°7."
        breadcrumb={[{ label: 'Centro de Estudiantes' }]}
        action={
          <Button asChild className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark sm:w-auto">
            <a
              href="http://centro.tecnica7ldz.edu.ar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5"
            >
              <span>Visitar Blog</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        }
      />

      <motion.div
        className="container mx-auto space-y-6 py-12 lg:py-16"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {studentCenters.map((center) => (
          <motion.article
            key={center.period}
            variants={staggerItem}
            whileHover={{ y: -3 }}
            className={`overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md ${
              center.isUpcoming ? 'border-amber-400/70' : 'border-border'
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="flex flex-col justify-between p-5 sm:p-7 md:col-span-5 lg:col-span-4">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {center.period}
                    </span>

                    {center.isUpcoming ? (
                      <span className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
                        <Vote className="h-3.5 w-3.5" aria-hidden="true" />
                        Próxima Lista
                      </span>
                    ) : center.period === '2025-2026' ? (
                      <span className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                        Mandato finalizado en 2026
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        Mandato cumplido
                      </span>
                    )}
                  </div>

                  <h2 className="font-heading text-2xl font-bold text-foreground">{center.name}</h2>

                  <div className="flex items-start gap-3">
                    <Users className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground">{center.president}</p>
                      <p className="text-xs text-muted-foreground">
                        {center.isUpcoming ? 'Representación estudiantil' : 'Presidencia del Centro'}
                      </p>
                    </div>
                  </div>

                  {center.description && (
                    <p className="border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {center.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex min-h-[220px] items-center justify-center border-t border-border bg-surface/60 p-6 md:col-span-7 md:border-l md:border-t-0 lg:col-span-8">
                {center.image ? (
                  <img
                    src={center.image}
                    alt={`Imagen de la lista ${center.name}`}
                    loading="lazy"
                    className="max-h-[300px] w-auto max-w-full rounded-lg object-contain"
                  />
                ) : center.isUpcoming ? (
                  <div className="max-w-md space-y-2.5 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                      <Vote className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-base font-bold text-foreground">
                      Convocatoria y Renovación 2026-2027
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      Espacio reservado para la próxima lista y conducción estudiantil electa por las y los estudiantes de la Escuela Técnica N°7.
                    </p>
                  </div>
                ) : (
                  <div className="max-w-md space-y-2.5 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                      <Users className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      {center.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      Registro histórico de la gestión. Fotografía de archivo no conservada.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
};

export default CentroEstudiantes;
