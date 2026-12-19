import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, BookKey, Users, FileText, GraduationCap, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/PageHeader';

interface MetricsResponse {
  usersCount: number;
  studentsCount: number;
  teachersCount: number;
  contactsCount: number;
  recentContacts: Array<{ id: number; name: string; email: string; submitted_at: string }>;
}

const SistemaGestion = () => {
  const { token, user } = useAuth();

  const { data: metrics, isLoading: loadingMetrics, error } = useQuery<MetricsResponse>({
    queryKey: ['admin-metrics'],
    queryFn: async () => {
      const res = await fetch('/api/admin/metrics', { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('No se pudieron cargar los indicadores');
      return res.json();
    },
    enabled: !!token && !!user && user.role === 'DIRECTOR',
  });

  const featureCards = [
    { title: 'Alumnos', description: 'Listado y gestión de estudiantes.', icon: Users, href: '/admin/students' },
    { title: 'Cursos', description: 'Administrar cursos y materias.', icon: BookKey, href: '/admin/courses' },
    { title: 'Reportes', description: 'Indicadores y estadísticas.', icon: BarChart, href: '/admin/reports' },
    { title: 'Campus Virtual', description: 'Vista académica para alumnos y docentes.', icon: GraduationCap, href: '/campus-virtual' },
  ];

  const kpis = [
    { label: 'Usuarios', value: metrics?.usersCount },
    { label: 'Alumnos', value: metrics?.studentsCount },
    { label: 'Docentes', value: metrics?.teachersCount },
    { label: 'Mensajes contacto', value: metrics?.contactsCount },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Administración Académica"
        title="Sistema de"
        highlight="Gestión"
        description="Panel central para administración académica y acceso rápido a módulos clave."
        breadcrumb={[{ label: 'Sistema de Gestión' }]}
      />

      <div className="container mx-auto space-y-10 py-12 lg:py-16">
        {user?.role !== 'DIRECTOR' && (
          <p className="rounded-lg border border-border bg-surface px-4 py-3 text-sm text-muted-foreground">
            Acceso limitado: los indicadores y reportes administrativos son visibles únicamente para cuentas de Dirección.
          </p>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featureCards.map((card) => (
            <Link key={card.title} to={card.href} className="group block">
              <Card className="h-full border-border bg-card transition-colors hover:border-primary/50 hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="font-heading text-lg font-bold text-foreground">
                    {card.title}
                  </CardTitle>
                  <card.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{card.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {user?.role === 'DIRECTOR' && (
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
              <Activity className="h-5 w-5 text-primary" aria-hidden="true" />
              <span>Indicadores</span>
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpis.map((k) => (
                <Card key={k.label} className="border-border bg-card">
                  <CardHeader className="pb-2">
                    <CardTitle className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {k.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    {loadingMetrics ? (
                      <Skeleton className="h-8 w-16" />
                    ) : (
                      <div className="font-heading text-3xl font-bold text-foreground">{k.value ?? '—'}</div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {user?.role === 'DIRECTOR' && (
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
              <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
              <span>Últimos contactos</span>
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {loadingMetrics && !metrics && [1, 2, 3].map((i) => <Skeleton key={i} className="h-24" />)}
              {metrics?.recentContacts?.slice(0, 6).map((rc) => (
                <Card key={rc.id} className="border-border bg-card">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center justify-between gap-2 text-base">
                      <span className="truncate">{rc.name}</span>
                      <Badge variant="secondary" className="shrink-0 font-mono text-xs">
                        {new Date(rc.submitted_at).toLocaleDateString()}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="break-all text-xs text-muted-foreground">{rc.email}</p>
                  </CardContent>
                </Card>
              ))}
              {metrics && metrics.recentContacts.length === 0 && (
                <div className="text-sm text-muted-foreground">Sin mensajes recientes.</div>
              )}
              {error && <div className="text-sm text-destructive">Error al cargar métricas.</div>}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default SistemaGestion;
