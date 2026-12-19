import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  FileText,
  Search,
  BookOpen,
  AlertCircle,
} from 'lucide-react';
import { calendarData } from '@/lib/calendarData';
import CalendarMonth from '@/components/CalendarMonth';
import PageHeader from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { fadeUp, staggerContainer, staggerItem, viewportOnce, EASE_SMOOTH } from '@/lib/animations';

const anexosABC = [
  {
    id: 'anexo-i',
    title: 'Anexo I',
    subtitle: 'Pautas y Criterios Generales',
    description:
      'Disposiciones reglamentarias, meta de 190 días de clases y lineamientos para escuelas bonaerenses.',
    url: 'https://abc.gob.ar/calendario_escolar/anexo-i',
    tag: 'Normativa',
  },
  {
    id: 'anexo-ii',
    title: 'Anexo II',
    subtitle: 'Secundaria y Educación Técnica',
    description:
      'Cronograma oficial para escuelas técnicas y secundarias: inicio de clases, receso invernal y cierre de ciclo.',
    url: 'https://abc.gob.ar/calendario_escolar/anexo-ii',
    tag: 'Técnica y Secundaria',
    highlight: true,
  },
  {
    id: 'anexo-iii',
    title: 'Anexo III',
    subtitle: 'Educación Superior',
    description:
      'Pautas y cronograma del ciclo lectivo para institutos de formación docente y técnica superior.',
    url: 'https://abc.gob.ar/calendario_escolar/anexo-iii',
    tag: 'Superior',
  },
  {
    id: 'anexo-iv',
    title: 'Anexo IV',
    subtitle: 'Efemérides y Conmemoraciones',
    description:
      'Jornadas institucionales, actos escolares, celebraciones pedagógicas y conmemoraciones cívicas.',
    url: 'https://abc.gob.ar/calendario_escolar/anexo-iv',
    tag: 'Efemérides',
  },
  {
    id: 'anexo-v',
    title: 'Anexo V',
    subtitle: 'Actividades Docentes y Administrativas',
    description:
      'Períodos de comisiones evaluadoras, intensificación pedagógica y organización institucional.',
    url: 'https://abc.gob.ar/calendario_escolar/anexo-v',
    tag: 'Gestión',
  },
];

const hitosInstitucionales = [
  {
    date: 'Febrero',
    title: 'Planificación e Intensificación',
    description:
      'Organización institucional, comisiones evaluadoras e instancias de intensificación previas al inicio de clases.',
    tag: 'Docentes y Alumnos',
  },
  {
    date: 'Marzo',
    title: 'Inicio del Ciclo Lectivo Oficial',
    description:
      'Comienzo formal de clases para todos los años del Nivel Secundario Técnico, materias áulicas y talleres.',
    tag: 'Oficial PBA',
  },
  {
    date: 'Mayo / Junio',
    title: '1° Período de Valoración RITE',
    description:
      'Registro Institucional de Trayectorias Educativas y primera entrega formal de informes pedagógicos a las familias.',
    tag: 'Evaluación',
  },
  {
    date: 'Julio',
    title: 'Receso Escolar de Invierno',
    description:
      'Dos semanas reglamentarias de receso invernal en toda la Provincia de Buenos Aires (Anexo II DGCyE).',
    tag: 'Receso Escolar',
  },
  {
    date: '15 de Noviembre',
    title: 'Día de la Educación Técnica y Muestra Anual',
    description:
      'Exposición abierta a la comunidad con desarrollos de software, proyectos con hardware/Arduino y producciones audiovisuales y multimediales.',
    tag: 'Educación Técnica',
  },
  {
    date: 'Diciembre',
    title: 'Intensificación y Cierre del Ciclo',
    description:
      'Períodos de intensificación y acreditación de materias, cierre de RITE y acto de colación de egresados técnicos.',
    tag: 'Cierre de Ciclo',
  },
];

const CalendarioAcademico = () => {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'holiday' | 'event' | 'recess'>('all');

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const handleScroll = () => {
      const bottom =
        Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 50;
      setIsAtBottom(bottom);
      setShowScrollButton(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredCalendarData = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    return calendarData
      .map((monthData) => {
        const filteredEvents = monthData.events.filter((evt) => {
          const matchesType = activeFilter === 'all' || evt.type === activeFilter;
          const matchesSearch =
            !term ||
            evt.description.toLowerCase().includes(term) ||
            evt.day.toLowerCase().includes(term) ||
            monthData.month.toLowerCase().includes(term);
          return matchesType && matchesSearch;
        });
        return {
          month: monthData.month,
          events: filteredEvents,
        };
      })
      .filter((monthData) => monthData.events.length > 0);
  }, [searchTerm, activeFilter]);

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge={`DGCyE Provincia de Buenos Aires · ${currentYear}`}
        title="Calendario Escolar"
        highlight={String(currentYear)}
        description='Fechas clave, anexos normativos del Portal ABC, feriados nacionales y etapas del ciclo lectivo de la E.E.S.T. N°7 "Manuel Sadosky".'
        breadcrumb={[{ label: 'Calendario Escolar' }]}
        action={
          <Button asChild className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark sm:w-auto">
            <a href="https://abc.gob.ar/calendario_escolar/" target="_blank" rel="noopener noreferrer">
              <span>Portal ABC Oficial</span>
              <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        }
      />

      <div className="container mx-auto space-y-14 py-12 lg:py-16">
        {/* Anexos Oficiales Portal ABC */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border bg-card p-5 sm:p-8"
        >
          <div className="mb-6 flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resolución DGCyE · Portal ABC</span>
              </p>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Anexos del Calendario Escolar Oficial {currentYear}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Consultá la documentación vigente y actualizaciones oficiales directamente en el portal de la Provincia de Buenos Aires.
              </p>
            </div>
            <a
              href="https://abc.gob.ar/calendario_escolar/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              <span>Ver calendario completo en abc.gob.ar</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {anexosABC.map((anexo) => (
              <motion.a
                key={anexo.id}
                variants={staggerItem}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                href={anexo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                  anexo.highlight
                    ? 'border-primary/50 bg-primary/[0.03] hover:border-primary'
                    : 'border-border bg-surface/50 hover:border-primary/40 hover:bg-surface'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-heading text-base font-bold text-foreground group-hover:text-primary">
                      <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                      {anexo.title}
                    </span>
                    <span className="rounded bg-card px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground border border-border">
                      {anexo.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">{anexo.subtitle}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{anexo.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs font-semibold text-primary">
                  <span>Abrir en Portal ABC</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </motion.a>
            ))}
          </motion.div>
        </motion.section>

        {/* Hitos Institucionales */}
        <section className="space-y-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="max-w-2xl space-y-2"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Organización escolar
            </p>
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Etapas del Ciclo Lectivo en la Técnica N°7
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {hitosInstitucionales.map((hito) => (
              <motion.article
                key={hito.title}
                variants={staggerItem}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md sm:p-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                      {hito.date}
                    </span>
                    <span className="rounded bg-surface px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {hito.tag}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground leading-snug">
                    {hito.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{hito.description}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        {/* Calendario Mensual con Buscador y Filtros */}
        <section className="space-y-6">
          <div className="flex flex-col gap-5 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1.5">
              <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                Calendario Detallado y Efemérides
              </h2>
              <p className="text-sm text-muted-foreground">
                Feriados nacionales (Ley 27.399), recesos y conmemoraciones pedagógicas de la PBA.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: 'all', label: 'Todos' },
                { key: 'holiday', label: 'Feriados' },
                { key: 'event', label: 'Efemérides' },
                { key: 'recess', label: 'Recesos' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key as 'all' | 'holiday' | 'event' | 'recess')}
                  className={`shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    activeFilter === tab.key
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar fecha o efeméride (ej: Malvinas, Receso)..."
              className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-16 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                Limpiar
              </button>
            )}
          </div>

          {filteredCalendarData.length > 0 ? (
            <div className="space-y-6">
              {filteredCalendarData.map((monthData) => (
                <CalendarMonth
                  key={monthData.month}
                  month={monthData.month}
                  events={monthData.events}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-3 rounded-xl border border-border bg-card p-10 text-center">
              <AlertCircle className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
              <h3 className="font-heading text-lg font-semibold text-foreground">
                No se encontraron fechas
              </h3>
              <p className="mx-auto max-w-sm text-sm text-muted-foreground">
                Probá limpiando el buscador o seleccionando la pestaña &ldquo;Todos&rdquo;.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm('');
                  setActiveFilter('all');
                }}
              >
                Restablecer filtros
              </Button>
            </div>
          )}
        </section>
      </div>

      <AnimatePresence>
        {showScrollButton && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.22, ease: EASE_SMOOTH }}
            className="fixed bottom-20 right-5 z-40 sm:bottom-24 sm:right-6"
          >
            <Button
              size="icon"
              onClick={() =>
                window.scrollTo({
                  top: isAtBottom ? 0 : document.documentElement.scrollHeight,
                  behavior: 'smooth',
                })
              }
              className="h-11 w-11 rounded-full border border-border bg-card text-foreground shadow-md hover:border-primary hover:bg-primary hover:text-primary-foreground"
              aria-label={isAtBottom ? 'Ir arriba' : 'Ir abajo'}
            >
              {isAtBottom ? <ArrowUp className="h-5 w-5" /> : <ArrowDown className="h-5 w-5" />}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CalendarioAcademico;
