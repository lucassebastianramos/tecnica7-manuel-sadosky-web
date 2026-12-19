import {
  FileDown,
  FileCheck2,
  CalendarDays,
  Mail,
  MapPin,
  Clock,
  Users,
  CheckCircle2,
  ExternalLink,
  Info,
} from 'lucide-react';
import { motion } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import { fadeUp, viewportOnce } from '@/lib/animations';

const PLANILLA_URL =
  'https://abc.gob.ar/secretarias/sites/default/files/2023-08/Secundaria%20-%20Planilla%20de%20inscripci%C3%B3n.pdf';
const PLANILLA_LABEL = '3- PLANILLA INSCRIPCION 2022 -SECUNDARIA - 12-9';

const sectionNav = [
  { id: 'planilla', label: '01 · Planilla oficial' },
  { id: 'documentacion', label: '02 · Documentación' },
  { id: 'fechas', label: '03 · Fechas y turnos' },
  { id: 'vacantes', label: '04 · Vacantes y consejos' },
  { id: 'contacto', label: '05 · Secretaría' },
];

const documentosRequeridos = [
  'DNI del alumno o alumna (original y fotocopia).',
  'Constancia de CUIL del estudiante.',
  'Partida de nacimiento del estudiante (original y fotocopia).',
  'Certificado de vacunas obligatorias al día (original y fotocopia).',
  'Título de Primaria o Constancia de finalización de 6° Grado (original y fotocopia).',
  'Certificado de Analítico Incompleto en trámite (solo para ingresantes a 2°, 3° o 4° año).',
  'DNI del padre, madre o tutor responsable (original y fotocopia).',
  'Dos (2) folios tamaño oficio.',
];

const InscripcionPage = () => {
  const currentYear = new Date().getFullYear();
  // Las inscripciones siempre corresponden obligatoriamente al próximo ciclo lectivo
  const enrollmentYear = currentYear + 1;

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge={`Inscripción · Ciclo Lectivo ${enrollmentYear}`}
        title="Inscripciones"
        highlight={String(enrollmentYear)}
        description={`Toda la información oficial, planilla de la DGCyE y documentación obligatoria para ingresar a la E.E.S.T. N°7 "Manuel Sadosky" en el ciclo lectivo ${enrollmentYear}.`}
        breadcrumb={[{ label: `Inscripciones ${enrollmentYear}` }]}
      />

      {/* Mobile horizontal quick-jump strip (not sticky so it never overlaps cards) */}
      <div className="border-b border-border bg-card lg:hidden">
        <div className="container mx-auto">
          <nav
            aria-label="Secciones de inscripción"
            className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar"
          >
            {sectionNav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="container mx-auto py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Desktop Sticky Sidebar Index ONLY on lg+ */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  En esta página
                </p>
                <nav aria-label="Índice de inscripción">
                  <ul className="space-y-1">
                    {sectionNav.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-primary"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="rounded-xl border border-border bg-surface p-5 space-y-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Trámite presencial
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  La planilla firmada y las fotocopias se entregan en la Secretaría de la escuela (Manuel Acevedo 1864, Banfield).
                </p>
              </div>
            </div>
          </aside>

          {/* Main Editorial Flow with smooth Framer Motion reveals */}
          <div className="min-w-0 space-y-8 sm:space-y-10 lg:col-span-9">
            {/* 01 · Planilla Oficial */}
            <motion.section
              id="planilla"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-5 text-white shadow-sm sm:p-8"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-300">
                    Paso 01 &middot; Documento oficial DGCyE / Portal ABC
                  </span>
                  <span className="rounded bg-white/10 px-2.5 py-0.5 font-mono text-xs text-slate-200">
                    PDF oficial
                  </span>
                </div>

                <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                  Descargar Planilla de Inscripción
                </h2>

                <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Descargá el formulario oficial de Nivel Secundario de la Provincia de Buenos Aires,
                  completalo con letra clara y firmalo para presentar junto con la documentación del ciclo lectivo{' '}
                  <strong className="font-semibold text-white">{enrollmentYear}</strong>.
                </p>

                <div className="pt-2">
                  <a
                    href={PLANILLA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full items-center justify-between gap-3 rounded-xl bg-white px-4 py-3.5 text-slate-950 shadow-sm transition-all hover:bg-slate-100 sm:inline-flex sm:w-auto sm:px-5"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <FileDown className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                      <span className="min-w-0 break-words text-left text-xs font-bold leading-snug sm:text-sm">
                        {PLANILLA_LABEL}
                      </span>
                    </span>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </motion.section>

            {/* 02 · Documentación Requerida */}
            <motion.section
              id="documentacion"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-8"
            >
              <div className="mb-6 space-y-2 border-b border-border pb-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                  Paso 02 &middot; Requisitos obligatorios
                </p>
                <h2 className="flex items-center gap-2.5 font-heading text-xl font-bold text-foreground sm:text-2xl">
                  <FileCheck2 className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>Documentación a presentar</span>
                </h2>
                <p className="text-sm text-muted-foreground">
                  Presentá siempre el documento original y su fotocopia legible para el cotejo en Secretaría.
                </p>
              </div>

              <ol className="divide-y divide-border">
                {documentosRequeridos.map((doc, index) => (
                  <li key={doc} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-surface font-mono text-xs font-semibold text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 text-sm leading-relaxed text-foreground sm:text-base">
                      {doc}
                    </span>
                  </li>
                ))}
              </ol>
            </motion.section>

            {/* 03 · Fechas y Turnos */}
            <motion.section
              id="fechas"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7">
                <div className="mb-5 space-y-1.5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                    Paso 03 &middot; Cronograma
                  </p>
                  <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                    <CalendarDays className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>Fechas importantes</span>
                  </h2>
                </div>

                <dl className="divide-y divide-border text-sm">
                  <div className="py-3 first:pt-0">
                    <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Inscripción presencial general
                    </dt>
                    <dd className="mt-1 font-semibold text-foreground">
                      10 al 20 de noviembre de {currentYear}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Remanentes y complementaria
                    </dt>
                    <dd className="mt-1 font-semibold text-foreground">
                      Febrero / Marzo de {enrollmentYear}
                    </dd>
                  </div>
                  <div className="py-3 last:pb-0">
                    <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Recepción de documentación
                    </dt>
                    <dd className="mt-1 text-muted-foreground">
                      Secretaría escolar &middot; Lunes a viernes de 07:30 a 18:00 hs.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7">
                <div className="mb-5 space-y-1.5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                    Cursado técnico
                  </p>
                  <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                    <Clock className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>Turnos y horarios</span>
                  </h2>
                </div>

                <dl className="divide-y divide-border text-sm">
                  <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
                    <dt className="font-medium text-foreground">Turno Mañana</dt>
                    <dd className="font-mono text-xs font-semibold text-primary sm:text-sm">
                      07:30 a 12:00 hs
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="font-medium text-foreground">Turno Tarde</dt>
                    <dd className="font-mono text-xs font-semibold text-primary sm:text-sm">
                      13:00 a 17:30 hs
                    </dd>
                  </div>
                  <div className="py-3 last:pb-0">
                    <dt className="font-medium text-foreground">Talleres y contraturnos</dt>
                    <dd className="mt-1 text-muted-foreground">
                      Según división, año de cursado y especialidad elegida.
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.section>

            {/* 04 · Vacantes y Recomendaciones */}
            <motion.section
              id="vacantes"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7">
                <h2 className="mb-3 flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                  <Users className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>Vacantes y cupos</span>
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Las vacantes se asignan conforme al orden reglamentario vigente de la DGCyE y la
                  presentación completa de la documentación. En caso de cubrirse el cupo inicial,
                  se habilita el registro en la lista de espera oficial.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7">
                <h2 className="mb-3 flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                  <Info className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>Recomendaciones</span>
                </h2>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Verificá que todos los datos de la planilla estén completos y legibles antes de concurrir.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Llevá original y fotocopia de cada documento en dos folios oficio.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Consultá previamente por vacantes si solicitás pase a 2°, 3° o 4° año ({enrollmentYear}).</span>
                  </li>
                </ul>
              </div>
            </motion.section>

            {/* 05 · Contacto Secretaría */}
            <motion.section
              id="contacto"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="rounded-xl border border-border bg-surface p-5 sm:p-8"
            >
              <div className="mb-5 space-y-1.5">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                  Paso 05 &middot; Canales oficiales
                </p>
                <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                  Contacto y consultas en Secretaría
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
                    <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Correos electrónicos oficiales</span>
                  </div>
                  <div className="space-y-1 text-sm">
                    <a
                      href="mailto:tecnica7lomasdezamora@abc.gob.ar"
                      className="block break-all font-medium text-primary hover:underline sm:break-normal"
                    >
                      tecnica7lomasdezamora@abc.gob.ar
                    </a>
                    <a
                      href="mailto:eet7lz@yahoo.com.ar"
                      className="block break-all font-medium text-primary hover:underline sm:break-normal"
                    >
                      eet7lz@yahoo.com.ar
                    </a>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
                    <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Sede institucional</span>
                  </div>
                  <p className="text-sm text-foreground">
                    Manuel Acevedo 1864, Banfield &middot; Provincia de Buenos Aires
                  </p>
                  <p className="text-xs text-muted-foreground">
                    A 4 cuadras de la estación Banfield &middot; Lunes a viernes de 07:30 a 18:00 hs.
                  </p>
                  <a
                    href="https://maps.google.com/?q=Manuel+Acevedo+1864,+Banfield,+Provincia+de+Buenos+Aires"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Ver ubicación en Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InscripcionPage;
