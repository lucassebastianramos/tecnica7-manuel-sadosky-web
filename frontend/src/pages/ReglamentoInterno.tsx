import { motion } from 'framer-motion';
import { Shield, Users, BookOpen, Scale, CheckCircle2 } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import PageHeader from '@/components/PageHeader';
import { staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';

const sections = [
  {
    value: 'item-1',
    title: 'Medidas de Seguridad e Higiene',
    icon: Shield,
    content: (
      <div className="space-y-4">
        <p className="text-sm font-medium text-foreground">
          Con el propósito de prevenir accidentes en el ingreso, egreso y permanencia escolar, se establece:
        </p>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {[
            'Entrar y salir de la escuela en forma ordenada y sin apuro.',
            'Cruzar las calles por las esquinas, mirando hacia ambos lados.',
            'Respetar las señales de tránsito y pasos peatonales habilitados.',
            'Evitar distracciones con dispositivos al cruzar calles o vías.',
            'No viajar en estribos ni sacar brazos por ventanillas del transporte.',
            'No arrojar objetos cortantes ni manipular herramientas fuera de indicación docente.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="rounded-lg border border-border bg-surface p-4 text-sm font-medium text-foreground">
          En todo momento representás a la E.E.S.T. N°7 &ldquo;Manuel Sadosky&rdquo;. Cuidemos la convivencia y el prestigio institucional.
        </p>
      </div>
    ),
  },
  {
    value: 'item-2',
    title: 'Acuerdo Institucional de Convivencia (AIC)',
    icon: Users,
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>
          El Acuerdo Institucional de Convivencia es una construcción colectiva de toda la comunidad
          educativa destinada a garantizar relaciones respetuosas y un clima adecuado para el estudio y el trabajo en taller.
        </p>
        <div className="space-y-2">
          <h3 className="font-heading text-sm font-bold text-foreground">Objetivos principales</h3>
          <ul className="space-y-2">
            {[
              'Fomentar el sentido de pertenencia y los buenos vínculos interpersonales.',
              'Promover el respeto mutuo entre estudiantes, docentes, preceptores, auxiliares y familias.',
              'Cuidar el edificio escolar, laboratorios, equipamiento e insumos.',
              'Fortalecer el abordaje transversal de la Educación Sexual Integral (ESI).',
            ].map((obj) => (
              <li key={obj} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ),
  },
  {
    value: 'item-3',
    title: 'Pautas Clave de Convivencia',
    icon: CheckCircle2,
    content: (
      <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
        <li>
          <strong className="text-foreground">Diálogo ante conflictos:</strong> resolver toda diferencia mediante el diálogo, rechazando cualquier forma de violencia.
        </li>
        <li>
          <strong className="text-foreground">Respeto:</strong> mantener un trato cordial y rechazar el acoso, la discriminación y las agresiones.
        </li>
        <li>
          <strong className="text-foreground">Vestimenta:</strong> asistir con ropa acorde al ámbito escolar y a las normas de seguridad de taller (se sugiere prenda azul identificatoria, no obligatoria).
        </li>
        <li>
          <strong className="text-foreground">Trabajo en equipo:</strong> fomentar la cooperación y el acompañamiento solidario entre pares.
        </li>
        <li>
          <strong className="text-foreground">Uso responsable de redes sociales:</strong> respetar la intimidad y dignidad de todos los integrantes de la comunidad.
        </li>
        <li>
          <strong className="text-foreground">Cuidado del espacio:</strong> preservar la higiene, el mobiliario y los equipos de uso común.
        </li>
      </ul>
    ),
  },
  {
    value: 'item-4',
    title: 'Evaluación y Régimen Académico (Res. 1650/24)',
    icon: BookOpen,
    content: (
      <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
        <p>Principales pautas vigentes según el Régimen Académico N° 1650/24 de la DGCyE:</p>
        <ul className="space-y-2">
          {[
            'El ciclo lectivo se organiza en dos cuatrimestres.',
            'Las materias se aprueban con calificación de 7 a 10 en ambos cuatrimestres.',
            'Instancias de intensificación en diciembre y febrero para aprendizajes pendientes.',
            'Promoción y acreditación de materias aprobadas sin recursado.',
            'Requisito reglamentario de asistencia por materia y taller.',
          ].map((rule) => (
            <li key={rule} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    value: 'item-5',
    title: 'Consejo Institucional de Convivencia (CIC)',
    icon: Scale,
    content: (
      <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
        <p>
          Órgano participativo que asesora al Equipo Directivo sobre acciones orientadas a una
          convivencia democrática basada en el respeto y el diálogo.
        </p>
        <p>
          <strong className="text-foreground">Composición:</strong> representantes de todos los claustros
          (estudiantes, docentes, preceptores, EOE, personal auxiliar y equipo de conducción).
        </p>
        <ul className="space-y-1.5">
          <li>&middot; Analizar y deliberar sobre asuntos y proyectos de convivencia.</li>
          <li>&middot; Promover la difusión y revisión continua del AIC.</li>
          <li>&middot; Reunirse periódicamente para atender necesidades de la comunidad escolar.</li>
        </ul>
      </div>
    ),
  },
];

const ReglamentoInterno = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Normativa Escolar · AIC"
        title="Reglamento"
        highlight="Interno"
        description="Pautas de seguridad, Acuerdo Institucional de Convivencia (AIC) y Régimen Académico vigente de la E.E.S.T. N°7."
        breadcrumb={[{ label: 'Reglamento Interno' }]}
      />

      <div className="container mx-auto py-12 lg:py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-4xl"
        >
          <Accordion type="single" collapsible defaultValue="item-1" className="space-y-4">
            {sections.map((section) => (
              <motion.div key={section.value} variants={staggerItem}>
                <AccordionItem
                  value={section.value}
                  className="overflow-hidden rounded-xl border border-border bg-card px-4 transition-colors hover:border-primary/40 sm:px-6"
                >
                  <AccordionTrigger className="py-5 text-left hover:no-underline">
                    <div className="flex items-center gap-3.5 pr-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <section.icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="font-heading text-base font-bold text-foreground sm:text-lg">
                        {section.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="border-t border-border pb-6 pt-5">
                    {section.content}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </div>
  );
};

export default ReglamentoInterno;
