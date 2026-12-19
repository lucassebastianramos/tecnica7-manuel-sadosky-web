import { FC } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { fadeUp, viewportOnce } from '@/lib/animations';

interface ProyectosParticipacionesProps {
  title: string;
  description: string;
  items: string[];
}

const ProyectosParticipaciones: FC<ProyectosParticipacionesProps> = ({ title, description, items }) => {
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
      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-6 md:grid-cols-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-start gap-3 rounded-lg bg-surface p-3.5 transition-colors hover:bg-secondary/60">
            <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="min-w-0 text-sm leading-relaxed text-foreground/85">{item}</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default ProyectosParticipaciones;
