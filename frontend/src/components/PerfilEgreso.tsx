import { FC } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { fadeUp, viewportOnce } from '@/lib/animations';

interface PerfilEgresoProps {
  title: string;
  description: string;
  items: string[];
}

const PerfilEgreso: FC<PerfilEgresoProps> = ({ title, description, items }) => {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="rounded-xl border border-border bg-card p-5 sm:p-8"
    >
      <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {description}
      </p>
      <ul className="mt-6 space-y-3 border-t border-border pt-6">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="min-w-0 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </motion.section>
  );
};

export default PerfilEgreso;
