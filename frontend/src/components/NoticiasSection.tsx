import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Instagram, ExternalLink, ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { fadeUp, viewportOnce } from '@/lib/animations';
import escudotec from '@/assets/optimized/escudotec.webp';
import { schoolNewsData } from '@/lib/newsData';

type CategoryFilter = 'Todas' | 'Especialidades' | 'Institucional' | 'Comunidad' | 'Innovación';

const NoticiasSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Todas');

  const filteredNews = useMemo(() => {
    if (selectedCategory === 'Todas') return schoolNewsData;
    return schoolNewsData.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const categories: CategoryFilter[] = ['Todas', 'Especialidades', 'Institucional', 'Comunidad', 'Innovación'];

  return (
    <section
      id="noticias"
      className="border-b border-border bg-background py-16 lg:py-24"
      aria-labelledby="noticias-title"
    >
      <div className="container mx-auto">
        {/* Header + Filter bar */}
        <motion.div
          className="mb-10 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              03 &middot; Actualidad Escolar
            </p>
            <h2
              id="noticias-title"
              className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Novedades y Publicaciones
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Actividades de taller, actos escolares, muestras técnicas y comunicados de la comunidad en Banfield.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filtrar noticias por categoría"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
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
        </motion.div>

        {/* Editorial News Grid with layout & subtle lift */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredNews.map((news, index) => (
            <motion.article
              layout
              key={news.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <img
                  src={news.image}
                  alt={news.title}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold uppercase tracking-wider text-primary">
                      {news.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {news.date}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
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
                      <span>Más info</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Official Instagram & Full Archive Band */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 rounded-xl border border-slate-800 bg-slate-950 p-6 text-white sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4 sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                <img
                  src={escudotec}
                  alt="Escudo de la Técnica 7"
                  width={56}
                  height={54}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-heading text-lg font-bold text-white">@tecnica7ldz</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Instagram Oficial
                  </span>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-slate-300">
                  Seguí las prácticas de taller, actos escolares y comunicados diarios en la cuenta oficial de la institución.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <Button
                asChild
                className="w-full bg-white font-semibold text-slate-950 hover:bg-slate-100 sm:w-auto"
              >
                <a
                  href="https://www.instagram.com/tecnica7ldz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Seguir en Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full border-slate-600 bg-transparent font-semibold text-white hover:border-white hover:bg-white hover:text-slate-950 sm:w-auto"
              >
                <Link to="/noticias" className="inline-flex items-center justify-center gap-2">
                  <span>Ver todas las noticias</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NoticiasSection;
