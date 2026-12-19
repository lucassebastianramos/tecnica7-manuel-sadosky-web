import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Calendar, GraduationCap, Star, Activity, FileText, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import { Skeleton } from '@/components/ui/skeleton';
import { apiFetch } from '@/lib/api';
import PageHeader from '@/components/PageHeader';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';
import type { CampusGrade } from '@/types/admin';

interface CampusSummary {
  coursesCount?: number;
  averageGrade?: number;
  recentMaterialsCount?: number;
  recentGrades?: CampusGrade[];
}

const CampusVirtual = () => {
  const { token, user } = useAuth();
  const role = user?.role;

  const { data: summary, isLoading: loadingSummary } = useQuery<CampusSummary>({
    queryKey: ['campus-summary'],
    queryFn: () => apiFetch<CampusSummary>('/api/campus/my/summary', { token }),
    enabled: !!token,
  });

  const campusFeatures = [
    {
      title: role === 'PROFESOR' ? 'Cursos que dicto' : 'Mis Cursos',
      description: role === 'PROFESOR' ? 'Listado de cursos asignados.' : 'Accedé a los cursos en los que estás inscripto.',
      icon: GraduationCap,
      href: '/campus/mis-cursos',
      disabled: false,
    },
    {
      title: 'Calificaciones',
      description: 'Consultá tus notas y el progreso académico.',
      icon: Star,
      href: '/campus/calificaciones',
      disabled: role === 'PROFESOR',
    },
    {
      title: 'Material de Estudio',
      description: role === 'PROFESOR' ? 'Administrá materiales de tus cursos.' : 'Encontrá recursos y apuntes.',
      icon: BookOpen,
      href: '/campus/materiales',
      disabled: false,
    },
    {
      title: 'Calendario Escolar',
      description: 'Consultá las fechas oficiales del ciclo lectivo.',
      icon: Calendar,
      href: '/calendario-academico',
      disabled: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Entorno Educativo"
        title="Campus"
        highlight="Virtual"
        description="Acceso a cursos, materiales de taller, calificaciones y calendario institucional."
        breadcrumb={[{ label: 'Campus Virtual' }]}
      />

      <div className="container mx-auto py-12 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-2"
          >
            {campusFeatures.map((feature) => (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                whileHover={feature.disabled ? undefined : { y: -3 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  to={feature.disabled ? '#' : feature.href}
                  className={`group block h-full ${feature.disabled ? 'cursor-not-allowed' : ''}`}
                  onClick={(e) => feature.disabled && e.preventDefault()}
                >
                  <Card
                    className={`h-full border-border bg-card transition-colors ${
                      feature.disabled ? 'opacity-60' : 'hover:border-primary/50 hover:shadow-md'
                    }`}
                  >
                    <CardHeader className="flex flex-row items-start justify-between gap-4">
                      <div className="min-w-0 space-y-1">
                        <CardTitle className="font-heading text-lg font-bold text-foreground">
                          {feature.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <feature.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      {!feature.disabled ? (
                        <span className="inline-flex items-center text-sm font-semibold text-primary">
                          <span>
                            {feature.title === 'Cursos que dicto' || feature.title === 'Mis Cursos'
                              ? 'Ver mis cursos'
                              : 'Ingresar'}
                          </span>
                          <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      ) : (
                        <span className="inline-block rounded bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                          Próximamente
                        </span>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-6"
          >
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-lg text-foreground">
                  <Activity className="h-5 w-5 text-primary" aria-hidden="true" />
                  <span>Resumen</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loadingSummary ? (
                  <SummarySkeleton />
                ) : (
                  <div className="space-y-3">
                    <Kpi label={role === 'PROFESOR' ? 'Cursos asignados' : 'Mis cursos'} value={summary?.coursesCount} />
                    {role === 'ALUMNO' && <Kpi label="Promedio General" value={summary?.averageGrade} suffix="/10" />}
                    <Kpi label="Materiales recientes" value={summary?.recentMaterialsCount} />
                  </div>
                )}
              </CardContent>
            </Card>

            {summary?.recentGrades && summary.recentGrades.length > 0 && role === 'ALUMNO' && (
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-heading text-lg text-foreground">
                    <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
                    <span>Calificaciones Recientes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {summary.recentGrades.map((g: CampusGrade) => (
                      <li
                        key={g.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface/50 p-2.5"
                      >
                        <span className="truncate font-medium text-foreground" title={g.title}>
                          {g.title}
                        </span>
                        <span className="shrink-0 font-mono font-semibold text-primary">
                          {g.score}/{g.max_score}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const Kpi: React.FC<{ label: string; value: number | undefined; suffix?: string }> = ({ label, value, suffix }) => (
  <div className="flex items-center justify-between rounded-lg border border-border bg-surface px-3.5 py-3">
    <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    <div className="font-heading text-lg font-bold text-foreground">
      {value ?? '—'}
      {value !== undefined && suffix}
    </div>
  </div>
);

const SummarySkeleton = () => (
  <div className="space-y-3">
    <Skeleton className="h-12 w-full" />
    <Skeleton className="h-12 w-full" />
    <Skeleton className="h-12 w-full" />
  </div>
);

export default CampusVirtual;
