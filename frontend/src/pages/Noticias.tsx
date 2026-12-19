import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Newspaper, ExternalLink, ArrowRight, Calendar, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/PageHeader';
import escudotec from '@/assets/optimized/escudotec.webp';
import { schoolNewsData } from '@/lib/newsData';
import { fadeUp, viewportOnce, EASE_SMOOTH } from '@/lib/animations';

type CategoryFilter = 'Todas' | 'Especialidades' | 'Institucional' | 'Comunidad' | 'Innovación';

const Noticias = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Todas');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredNews = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    return schoolNewsData.filter((item) => {
      const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
      const matchesSearch =
        !term ||
        item.title.toLowerCase().includes(term) ||
        item.summary.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const categories: CategoryFilter[] = ['Todas', 'Especialidades', 'Institucional', 'Comunidad', 'Innovación'];

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Actualidad Escolar"
        title="Noticias y"
        highlight="Novedades"
        description='Publicaciones institucionales, proyectos de taller, actos escolares y la actividad diaria de la E.E.S.T. N°7 "Manuel Sadosky" en Banfield.'
        breadcrumb={[{ label: 'Noticias' }]}
      />

      <div className="container mx-auto space-y-10 py-12 lg:py-16">
        {/* Official Instagram Bar */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border bg-card p-5 sm:p-6"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <img
                src={escudotec}
                alt="Escudo Técnica 7"
                width={56}
                height={54}
                decoding="async"
                className="h-14 w-14 shrink-0 rounded-xl border border-border bg-surface p-1 object-contain"
              />
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-heading text-lg font-bold text-foreground">@tecnica7ldz</h2>
                  <Instagram className="h-4 w-4 text-primary" aria-hidden="true" />
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Canal oficial de Instagram con fotos de los talleres, actos y comunicados escolares.
                </p>
              </div>
            </div>

            <Button asChild className="w-full shrink-0 bg-primary font-semibold text-primary-foreground hover:bg-primary-dark sm:w-auto">
              <a
                href="https://www.instagram.com/tecnica7ldz/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Seguir cuenta oficial</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </motion.section>

        {/* Filter & Search */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  selectedCategory === cat
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar noticia..."
              className="w-full rounded-lg border border-border bg-card py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {/* Grid */}
        {filteredNews.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredNews.map((news, idx) => (
              <motion.article
                key={news.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.05, 0.25), ease: EASE_SMOOTH }}
                whileHover={{ y: -4 }}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <img
                    src={news.image}
                    alt={news.title}
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold uppercase tracking-wider text-primary">
                        {news.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {news.date}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold leading-snug text-foreground">
                      {news.title}
                    </h3>
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {news.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs sm:text-sm">
                    <a
                      href={news.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-foreground transition-colors hover:text-primary"
                    >
                      <Instagram className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span>Ver en Instagram</span>
                      <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </a>

                    {news.internalUrl && (
                      <Link
                        to={news.internalUrl}
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                      >
                        <span>Ver sección</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        ) : (
          <div className="mx-auto max-w-md space-y-3 rounded-xl border border-border bg-card p-10 text-center">
            <Newspaper className="mx-auto h-9 w-9 text-muted-foreground" aria-hidden="true" />
            <h3 className="font-heading text-lg font-bold text-foreground">
              No se encontraron publicaciones
            </h3>
            <p className="text-sm text-muted-foreground">
              No hay noticias que coincidan con los filtros seleccionados.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedCategory('Todas');
                setSearchTerm('');
              }}
            >
              Limpiar búsqueda
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Noticias;
