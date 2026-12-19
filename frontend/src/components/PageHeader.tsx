import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import { fadeUp, staggerContainer } from '@/lib/animations';

export interface PageBreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  badge: string;
  title: string;
  highlight?: string;
  description?: string;
  breadcrumb?: PageBreadcrumbItem[];
  action?: React.ReactNode;
  className?: string;
}

const PageHeader = ({
  badge,
  title,
  highlight,
  description,
  breadcrumb,
  action,
  className,
}: PageHeaderProps) => {
  return (
    <section
      className={cn(
        'border-b border-border bg-surface pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14',
        className
      )}
    >
      <div className="container mx-auto">
        <motion.div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <div className="min-w-0 max-w-3xl space-y-4">
            {breadcrumb && breadcrumb.length > 0 && (
              <motion.nav aria-label="Ruta de navegación" variants={fadeUp}>
                <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
                  <li>
                    <Link
                      to="/"
                      className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                    >
                      <Home className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inicio</span>
                    </Link>
                  </li>
                  {breadcrumb.map((item) => (
                    <li key={item.label} className="flex items-center gap-1.5">
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" aria-hidden="true" />
                      {item.href ? (
                        <Link to={item.href} className="transition-colors hover:text-primary">
                          {item.label}
                        </Link>
                      ) : (
                        <span aria-current="page" className="font-medium text-foreground">
                          {item.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </motion.nav>
            )}

            <motion.p
              variants={fadeUp}
              className="font-mono text-xs font-semibold uppercase tracking-widest text-primary"
            >
              {badge}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {title}{' '}
              {highlight && <span className="text-primary">{highlight}</span>}
            </motion.h1>

            {description && (
              <motion.p
                variants={fadeUp}
                className="text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                {description}
              </motion.p>
            )}
          </div>

          {action && (
            <motion.div variants={fadeUp} className="shrink-0">
              {action}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default PageHeader;
