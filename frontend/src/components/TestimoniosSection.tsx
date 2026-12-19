import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Linkedin } from 'lucide-react';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';
import fotoLucas from '@/assets/optimized/avatar-lucas.webp';
import fotoAbril from '@/assets/optimized/avatar-abril.webp';
import fotoAlejo from '@/assets/optimized/avatar-alejo.webp';
import fotoJuan from '@/assets/optimized/avatar-juan.webp';

const testimonios = [
  {
    nombre: 'Lucas Ramos',
    rol: 'Desarrollador y cofundador de la plataforma',
    testimonio:
      'Egresar de la Técnica 7 fue una de las mejores decisiones de mi vida. La formación que recibí me abrió las puertas al mundo laboral y me dio las herramientas para co-fundar la página de la escuela.',
    avatar: fotoLucas,
    linkedin: 'https://www.linkedin.com/in/lucas-sebastian-ramos/',
  },
  {
    nombre: 'Abril Lezcano',
    rol: 'Desarrolladora Backend',
    testimonio:
      'En la Técnica 7 descubrí mi pasión por el desarrollo backend y las bases de datos. Los conocimientos en SQL y programación que adquirí me permitieron diseñar e implementar la arquitectura del servidor y la base de datos de esta página.',
    avatar: fotoAbril,
    linkedin: 'https://www.linkedin.com/in/abril-lezcano-98b39633b/',
  },
  {
    nombre: 'Alejo Mirarchi',
    rol: 'Desarrollador Front-End principal',
    testimonio:
      'La Técnica 7 no solo me formó como programador, sino que también me enseñó a trabajar en equipo y a liderar proyectos. Estoy orgulloso de formar parte de esta comunidad y de contribuir a la plataforma web de la escuela.',
    avatar: fotoAlejo,
    linkedin: 'https://www.linkedin.com/in/alejo-mirarchi-b0a13b370/',
  },
  {
    nombre: 'Juan Zavala',
    rol: 'Desarrollador Front-End',
    testimonio:
      'El camino hacia ser desarrollador front-end nació en la Técnica 7, donde la disciplina y el trabajo en equipo marcaron mi forma de trabajar. Hoy aplico esas lecciones para transformar ideas en realidades digitales.',
    avatar: fotoJuan,
    linkedin: 'https://www.linkedin.com/in/juan-sebastian-zavala-419a7a397',
  },
];

const TestimoniosSection = () => {
  return (
    <section className="bg-surface py-16 lg:py-24" aria-labelledby="testimonios-title">
      <div className="container mx-auto">
        <motion.div
          className="mb-12 max-w-2xl space-y-3"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            04 &middot; Comunidad y Egresados
          </p>
          <h2
            id="testimonios-title"
            className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Hecho por estudiantes y egresados de la escuela
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Esta plataforma institucional fue diseñada y programada por estudiantes y egresados de nuestra tecnicatura.
          </p>
        </motion.div>

        {/* Balanced 2x2 Grid with staggered scroll reveal */}
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {testimonios.map((item) => (
            <motion.figure
              key={item.nombre}
              variants={staggerItem}
              whileHover={{ y: -3 }}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7"
            >
              <blockquote className="text-sm leading-relaxed text-foreground/85 sm:text-base">
                &ldquo;{item.testimonio}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <Avatar className="h-11 w-11 shrink-0 border border-border">
                    <AvatarImage src={item.avatar} alt={item.nombre} width={44} height={44} loading="lazy" decoding="async" />
                    <AvatarFallback className="bg-primary/10 font-semibold text-primary">
                      {item.nombre.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate font-heading text-sm font-bold text-foreground sm:text-base">
                      {item.nombre}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{item.rol}</p>
                  </div>
                </div>

                <a
                  href={item.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Perfil de LinkedIn de ${item.nombre}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimoniosSection;
