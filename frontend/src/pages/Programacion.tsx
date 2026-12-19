import { motion } from 'framer-motion';
import { Cpu, Code, Smartphone, Globe, Database, Shield, Briefcase, Download, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/PageHeader';
import PerfilEgreso from '@/components/PerfilEgreso';
import SalidaLaboral from '@/components/SalidaLaboral';
import PracticasProfesionales from '@/components/PracticasProfesionales';
import ProyectosParticipaciones from '@/components/ProyectosParticipaciones';
import ImageGallery from '@/components/ImageGallery';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';
import programacionImg from '@/assets/optimized/programacion.webp';
import codificacionImg from '@/assets/optimized/codificacion.webp';
import fotoalumnosImg from '@/assets/optimized/fotoalumnos.webp';
import horariosCicloSuperior from '@/assets/Horarios ciclo superior (2).xlsx';

const tecnologias = [
  'Visual Basic .NET',
  'SQL',
  'HTML',
  'CSS',
  'JavaScript',
  'C#',
  'PHP',
  'Arduino',
  'Python',
  'React',
];

const competencias = [
  {
    icon: Code,
    title: 'Creación de Soluciones',
    description: 'Desarrollo de soluciones informáticas a problemas reales y requerimientos técnicos.',
  },
  {
    icon: Database,
    title: 'Sistemas de Gestión',
    description: 'Diseño de bases de datos relacionales y sistemas integrales de gestión.',
  },
  {
    icon: Smartphone,
    title: 'Aplicaciones Móviles',
    description: 'Construcción de aplicaciones adaptables y multiplataforma.',
  },
  {
    icon: Globe,
    title: 'Desarrollo Web',
    description: 'Interfaces web estáticas y dinámicas con estándares modernos.',
  },
  {
    icon: Shield,
    title: 'Seguridad Informática',
    description: 'Buenas prácticas de resguardo de información, redes y aplicaciones.',
  },
  {
    icon: Cpu,
    title: 'Hardware y Sistemas',
    description: 'Aprovechamiento técnico de hardware, sistemas operativos, redes y Arduino.',
  },
];

const Programacion = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Ciclo Superior · 4° a 7° Año"
        title="Técnico en"
        highlight="Programación"
        description="Especialidad enfocada en el desarrollo de software, sistemas web, bases de datos, hardware y redes mediante trabajo por proyectos."
        breadcrumb={[{ label: 'Especialidades' }, { label: 'Programación' }]}
      />

      <div className="container mx-auto space-y-10 py-12 lg:py-16">
        {/* Overview & Stack */}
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
              Las materias y talleres se centran en el desarrollo de software, diseño web estático y
              dinámico, bases de datos, seguridad informática, procesos industriales y hardware.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Los laboratorios cuentan con computadoras equipadas con entornos de desarrollo,
              compiladores y herramientas específicas para el cursado práctico semanal.
            </p>
          </div>

          <div className="space-y-3 border-t border-border pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Tecnologías y entornos
            </h3>
            <div className="flex flex-wrap gap-2">
              {tecnologias.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {tech}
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
                  Descargá el cronograma de materias y contraturnos de taller (.xlsx).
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

        {/* Formato Consultora */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-xl border border-border border-l-4 border-l-primary bg-card p-6 sm:p-8 space-y-3"
        >
          <div className="flex items-center gap-2.5 text-primary">
            <Briefcase className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest">
              Metodología de proyectos
            </span>
          </div>
          <h2 className="font-heading text-2xl font-bold text-foreground">
            Formato de Consultora Privada
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Desde 4° hasta 7° año los estudiantes conforman equipos de desarrollo que trabajan con una
            dinámica similar a una consultora de software para clientes internos y externos. Mediante
            aprendizaje basado en proyectos (ABP), recorren todo el ciclo de vida: relevamiento de
            requerimientos, diseño, programación, pruebas y mantenimiento.
          </p>
        </motion.section>

        {/* Competencias */}
        <section className="space-y-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-2"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Áreas de formación
            </p>
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Competencias del Técnico en Programación
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {competencias.map((comp) => (
              <motion.article
                key={comp.title}
                variants={staggerItem}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-border bg-card p-5 space-y-3 transition-shadow hover:shadow-md sm:p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <comp.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground">{comp.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{comp.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <PerfilEgreso
          title="Perfil del Egresado"
          description="El Técnico en Programación está capacitado para producir programas o componentes de sistemas de computación, interpretar especificaciones de diseño, documentar soluciones, verificar y depurar código y trabajar en equipos organizados por proyecto."
          items={[
            'Interpretar especificaciones de diseño o requisitos de las asignaciones a programar.',
            'Planificar su trabajo en el contexto del equipo de desarrollo y la tecnología a utilizar.',
            'Producir programas, módulos o componentes de sistemas de computación.',
            'Verificar y depurar el producto desarrollado.',
            'Realizar revisiones cruzadas de código e interfaces.',
            'Redactar documentación técnica y de usuario acorde a los requerimientos funcionales.',
            'Explotar las funcionalidades de los sistemas de información, hardware, software y redes.',
          ]}
        />

        <SalidaLaboral
          title="Salida Laboral"
          description="El egresado puede desempeñarse en empresas de desarrollo de software, departamentos de sistemas, consultorías tecnológicas o emprendimientos propios."
          items={[
            'Servicios informáticos para PyMEs en análisis, programación y producción de software.',
            'Áreas de informática y procesamiento de datos en organizaciones de distintos sectores.',
            'Emprendimientos propios o asociativos de desarrollo de aplicaciones y sitios web.',
            'Empresas de implantación, soporte y mantenimiento de sistemas informáticos.',
            'Comercialización y asesoramiento técnico de equipos y sistemas.',
            'Administración pública y ONGs en mantenimiento y gestión de la información.',
          ]}
        />

        <PracticasProfesionales
          title="Prácticas Profesionalizantes"
          description="Estrategias formativas integradas en 7° año para que los estudiantes consoliden e integren las capacidades del perfil profesional en situaciones reales de trabajo."
          items={[
            'Encuentro y retroalimentación con organismos del sector socioproductivo local.',
            'Apertura y articulación de la escuela con instituciones de la comunidad.',
            'Transición acompañada desde la escuela técnica hacia el empleo y los estudios superiores.',
            'Reconocimiento de las demandas tecnológicas del contexto productivo regional.',
          ]}
        />

        <ProyectosParticipaciones
          title="Proyectos y Participaciones"
          description="Instancias extracurriculares en las que participan nuestros estudiantes a lo largo del ciclo."
          items={[
            'Olimpíadas de Informática y Programación.',
            'Feria de Ciencias y Tecnología y Muestra Anual Técnica.',
            'Proyectos con microcontroladores (Arduino) y automatización.',
            'Charlas, visitas técnicas y desarrollo de plataformas institucionales.',
          ]}
        />

        <ImageGallery
          title="Galería de la Especialidad"
          images={[programacionImg, codificacionImg, fotoalumnosImg]}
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
                ¿Te interesa estudiar Programación?
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Revisá los requisitos y fechas de inscripción o escribinos por correo institucional.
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
                <Link to="/contacto">Contactar</Link>
              </Button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Programacion;
