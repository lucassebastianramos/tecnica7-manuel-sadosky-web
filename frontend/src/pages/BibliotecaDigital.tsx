import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, BookOpen, Video, FileText, AlertCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { EASE_SMOOTH } from '@/lib/animations';

interface ResourceItem {
  title: string;
  description: string;
  category: string;
  type: 'libro' | 'video' | 'guia';
}

const featuredResources: ResourceItem[] = [
  {
    title: 'Manual de Programación en C++',
    description: 'Guía introductoria y avanzada sobre estructuras de datos, lógica y algoritmos.',
    category: 'Programación',
    type: 'libro',
  },
  {
    title: 'Historia de la Tecnología',
    description: 'Recorrido histórico por la evolución técnica e informática en la sociedad.',
    category: 'Cultura General',
    type: 'libro',
  },
  {
    title: 'Fundamentos de Producción Audiovisual',
    description: 'Principios de guión, encuadre, sonido y montaje para talleres de Multimedios.',
    category: 'Multimedios',
    type: 'guia',
  },
  {
    title: 'Redes de Computadoras',
    description: 'Material de referencia sobre protocolos, arquitectura de redes y seguridad básica.',
    category: 'Programación',
    type: 'guia',
  },
  {
    title: 'Introducción a SQL y Bases de Datos',
    description: 'Ejercicios prácticos de modelado relacional, consultas y normalización.',
    category: 'Programación',
    type: 'video',
  },
  {
    title: 'Diseño Gráfico y Tipografía Digital',
    description: 'Criterios de composición, contraste y color aplicados a piezas digitales.',
    category: 'Multimedios',
    type: 'video',
  },
];

const typeLabels: Record<ResourceItem['type'], string> = {
  libro: 'Libro',
  video: 'Video',
  guia: 'Guía',
};

const BibliotecaDigital = () => {
  const [filterType, setFilterType] = useState<'' | 'libro' | 'video' | 'guia'>('');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredResources = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return featuredResources.filter((item) => {
      const matchesType = !filterType || item.type === filterType;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [filterType, searchTerm]);

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Recursos Académicos"
        title="Biblioteca"
        highlight="Digital"
        description="Catálogo de bibliografía de referencia, guías de taller y material de estudio para Ciclo Básico, Programación y Multimedios."
        breadcrumb={[{ label: 'Biblioteca Digital' }]}
      />

      <div className="container mx-auto space-y-10 py-12 lg:py-16">
        {/* Search & Filter Controls */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar libros, guías o temas..."
              className="bg-card pl-10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: '', label: 'Todos', icon: Search },
              { key: 'libro', label: 'Libros', icon: BookOpen },
              { key: 'guia', label: 'Guías', icon: FileText },
              { key: 'video', label: 'Videos', icon: Video },
            ].map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setFilterType(tab.key as '' | 'libro' | 'video' | 'guia')}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  filterType === tab.key
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filteredResources.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource, idx) => (
              <motion.article
                key={resource.title}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: Math.min(idx * 0.05, 0.25), ease: EASE_SMOOTH }}
                whileHover={{ y: -3 }}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold uppercase tracking-wider text-primary">
                      {resource.category}
                    </span>
                    <span className="rounded bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                      {typeLabels[resource.type]}
                    </span>
                  </div>
                  <h2 className="font-heading text-lg font-bold text-foreground">
                    {resource.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {resource.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-border pt-3 text-xs text-muted-foreground">
                  Disponible para consulta en biblioteca escolar y campus.
                </div>
              </motion.article>
            ))}
          </motion.div>
        ) : (
          <div className="mx-auto max-w-md space-y-3 rounded-xl border border-border bg-card p-10 text-center">
            <AlertCircle className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <h2 className="font-heading text-lg font-semibold text-foreground">
              Sin resultados
            </h2>
            <p className="text-sm text-muted-foreground">
              No encontramos recursos que coincidan con &ldquo;{searchTerm}&rdquo;.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchTerm('');
                setFilterType('');
              }}
            >
              Mostrar todos los recursos
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BibliotecaDigital;
