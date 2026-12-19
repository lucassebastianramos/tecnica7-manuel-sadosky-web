import { motion } from 'framer-motion';
import { Monitor, Camera, Palette, Film, Music, Megaphone, Download, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/PageHeader';
import PerfilEgreso from '@/components/PerfilEgreso';
import SalidaLaboral from '@/components/SalidaLaboral';
import PracticasProfesionales from '@/components/PracticasProfesionales';
import ProyectosParticipaciones from '@/components/ProyectosParticipaciones';
import ImageGallery from '@/components/ImageGallery';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';
import multimediosImg from '@/assets/optimized/multimedios.webp';
import teatromalvinasImg from '@/assets/optimized/teatromalvinas.webp';
import multimediaImg from '@/assets/optimized/multimedia.webp';
import horariosCicloSuperior from '@/assets/Horarios ciclo superior (2).xlsx';

const talleres = [
  'Sistemas Multimediales',
  'Guión',
  'Síntesis de Imagen y Animación',
  'Realización Audiovisual',
  'Diseño Gráfico',
  'Edición de Video',
  'Fotografía Digital',
  'Audio y Sonido',
];

const areas = [
  {
    icon: Camera,
    title: 'Publicidad y Fotografía',
    description: 'Creación de campañas, composición fotográfica y piezas promocionales.',
  },
  {
    icon: Film,
    title: 'Realización Audiovisual',
    description: 'Guión, rodaje, edición y montaje de cortometrajes y piezas audiovisuales.',
  },
  {
    icon: Palette,
    title: 'Editorial e Ilustración',
    description: 'Diseño gráfico, diagramación editorial e ilustración digital.',
  },
  {
    icon: Monitor,
    title: 'Medios Digitales',
    description: 'Desarrollo de contenidos integrales para plataformas digitales y web.',
  },
  {
    icon: Music,
    title: 'Producción de Audio y Radio',
    description: 'Grabación, edición, sonorización y operación en la radio escolar.',
  },
  {
    icon: Megaphone,
    title: 'Comunicación Visual',
    description: 'Diseño de identidad visual y estrategias de comunicación institucional.',
  },
];

const equipamiento = [
  'Cámaras fotográficas y de video para prácticas de rodaje.',
  'Micrófonos, consolas y equipos de grabación de sonido.',
  'Software de diseño gráfico, edición de video y animación.',
  'Espacio de radio escolar y estudio de grabación.',
  'Laboratorio de diseño y postproducción digital.',
];

const Multimedios = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Ciclo Superior · 4° a 7° Año"
        title="Técnico en"
        highlight="Multimedios"
        description="Especialidad dedicada a la creación audiovisual, el diseño gráfico, la animación, la comunicación radial y los medios digitales."
        breadcrumb={[{ label: 'Especialidades' }, { label: 'Multimedios' }]}
      />

      <div className="container mx-auto space-y-10 py-12 lg:py-16">
        {/* Overview & Talleres */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 rounded-xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              ¿Qué abarca la tecnicatura?
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Las materias y talleres articulan creación audiovisual, diseño digital, guión,
              síntesis de imagen y animación, fotografía, sonido y sistemas multimediales.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Los estudiantes trabajan en laboratorios equipados con computadoras, software
              específico, cámaras, micrófonos y equipamiento de sonido para proyectos reales.
            </p>
          </div>

          <div className="space-y-3 border-t border-border pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Talleres especializados
            </h3>
            <div className="flex flex-wrap gap-2">
              {talleres.map((taller) => (
                <span
                  key={taller}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
                >
                  {taller}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Horarios */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Download className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="font-heading text-lg font-bold text-foreground sm:text-xl">
                  Horarios del Ciclo Superior
                </h2>
                <p className="text-sm text-muted-foreground">
                  Descargá el cronograma de materias y talleres (.xlsx).
                </p>
              </div>
            </div>
            <Button asChild className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark sm:w-auto">
              <a href={horariosCicloSuperior} download="Horarios Ciclo Superior.xlsx">
                <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                Descargar Horarios
              </a>
            </Button>
          </div>
        </motion.section>

        {/* Áreas de desarrollo */}
        <section className="space-y-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-2"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Disciplinas
            </p>
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Áreas de Desarrollo
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {areas.map((area) => (
              <motion.article
                key={area.title}
                variants={staggerItem}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-border bg-card p-5 space-y-3 transition-shadow hover:shadow-md sm:p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <area.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground">{area.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{area.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <PerfilEgreso
          title="Perfil del Egresado"
          description="El Técnico en Multimedios está capacitado para diseñar, producir y realizar productos multimediales integrando diseño gráfico, producción audiovisual, sonido, animación y comunicación digital."
          items={[
            'Relevar, seleccionar y clasificar información para la redacción de guiones originales o adaptados.',
            'Componer piezas fotográficas y de diseño gráfico aplicando teoría del color y lenguaje visual.',
            'Generar producciones simbólicas y comunicacionales propias mediante recursos tecnológicos.',
            'Aplicar técnicas de sonorización, musicalización y grabación de diálogos.',
            'Planificar y diseñar tareas de realización para radio, cine, televisión y medios digitales.',
            'Editar, compaginar y evaluar producciones multimediales integrales.',
          ]}
        />

        <SalidaLaboral
          title="Salida Laboral"
          description="El Técnico en Multimedios puede desempeñarse en industrias creativas, productoras, medios de comunicación y estudios digitales."
          items={[
            'Productoras de cine, video y televisión.',
            'Agencias de publicidad y comunicación digital.',
            'Medios de comunicación (radios, canales, portales informativos).',
            'Estudios de diseño gráfico, editorial e identidad visual.',
            'Equipos de animación, arte digital y videojuegos.',
            'Postproducción de sonido y video, streaming y emprendimientos independientes.',
          ]}
        />

        <PracticasProfesionales
          title="Prácticas Profesionalizantes"
          description="Estrategias formativas integradas en el último año para consolidar capacidades técnicas en situaciones reales de producción."
          items={[
            'Articulación con organismos, productoras y entidades de la comunidad.',
            'Participación en producciones institucionales y cobertura de eventos.',
            'Puente práctico entre la formación secundaria técnica y el ámbito laboral o universitario.',
            'Vinculación con las demandas comunicacionales de la región.',
          ]}
        />

        <ProyectosParticipaciones
          title="Proyectos y Participaciones"
          description="Actividades y muestras realizadas por los cursos de la tecnicatura."
          items={[
            'Certámenes y Olimpíadas de Fotografía y Video.',
            'Radio Escolar y programas en vivo conducidos por estudiantes.',
            'Muestras anuales de diseño, cortometrajes y animación.',
            'Visitas educativas a teatros, estudios y festivales audiovisuales.',
          ]}
        />

        {/* Equipamiento */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border bg-surface p-6 sm:p-8"
        >
          <h2 className="mb-4 font-heading text-xl font-bold text-foreground sm:text-2xl">
            Herramientas y Equipamiento de Taller
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {equipamiento.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/85">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        <ImageGallery
          title="Galería de la Especialidad"
          images={[multimediosImg, teatromalvinasImg, multimediaImg]}
        />

        {/* CTA */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-slate-800 bg-slate-950 p-6 text-white sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-heading text-2xl font-bold text-white">
                ¿Te apasiona la producción audiovisual y el diseño?
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Conocé el proceso de inscripción o escuchá los proyectos de nuestra Radio Escolar.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <Button asChild className="bg-white font-semibold text-slate-950 hover:bg-slate-100">
                <Link to="/inscripcion">
                  Ver Inscripciones <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-slate-700 bg-transparent font-semibold text-white hover:bg-slate-900 hover:text-white"
              >
                <Link to="/radio">Conocer la Radio</Link>
              </Button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Multimedios;
