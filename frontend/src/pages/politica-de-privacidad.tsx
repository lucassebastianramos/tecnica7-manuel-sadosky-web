import PageHeader from '@/components/PageHeader';

const PoliticaDePrivacidad = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Protección de Datos · Ley 25.326"
        title="Política de"
        highlight="Privacidad"
        description='Cómo recopilamos, utilizamos y protegemos los datos en el sitio institucional de la E.E.S.T. N°7 "Manuel Sadosky".'
        breadcrumb={[{ label: 'Política de Privacidad' }]}
      />

      <div className="container mx-auto py-12 lg:py-16">
        <article className="mx-auto max-w-4xl space-y-8 rounded-xl border border-border bg-card p-6 sm:p-10">
          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              1. Introducción
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              En la Escuela de Educación Secundaria Técnica N°7 &ldquo;Manuel Sadosky&rdquo; (Banfield,
              Lomas de Zamora) nos comprometemos a proteger la privacidad de los usuarios de nuestro
              sitio web y plataforma institucional.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              2. Información que Recopilamos
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground sm:text-base">
              <li>Datos de contacto proporcionados voluntariamente en formularios (nombre, correo electrónico, consultas).</li>
              <li>Información técnica básica de navegación necesaria para el funcionamiento y seguridad del sitio.</li>
              <li>Datos académicos o administrativos requeridos para la gestión escolar.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              3. Uso y Protección de la Información
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground sm:text-base">
              <li>Gestionar inscripciones, consultas y comunicaciones institucionales.</li>
              <li>Cumplir con las obligaciones normativas de la Dirección General de Cultura y Educación (DGCyE).</li>
              <li>No comercializamos ni compartimos información personal con terceros con fines publicitarios.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              4. Derechos de los Usuarios
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Usted puede acceder, rectificar o solicitar la actualización de sus datos personales
              conforme a lo previsto por la Ley Nacional de Protección de Datos Personales N° 25.326.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              5. Contacto Institucional
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Para consultas sobre privacidad o tratamiento de datos, comuníquese a través de nuestros
              canales oficiales:{' '}
              <a
                href="mailto:tecnica7lomasdezamora@abc.gob.ar"
                className="break-all font-medium text-primary hover:underline sm:break-normal"
              >
                tecnica7lomasdezamora@abc.gob.ar
              </a>{' '}
              o{' '}
              <a
                href="mailto:eet7lz@yahoo.com.ar"
                className="break-all font-medium text-primary hover:underline sm:break-normal"
              >
                eet7lz@yahoo.com.ar
              </a>
              , o personalmente en la Secretaría escolar (Manuel Acevedo 1864, Banfield, Provincia de
              Buenos Aires, a 4 cuadras de la estación).
            </p>
          </section>

          <footer className="border-t border-border pt-5 text-xs text-muted-foreground">
            Última actualización: {new Date().getFullYear()} &mdash; E.E.S.T. N°7 &ldquo;Manuel Sadosky&rdquo;, Banfield.
          </footer>
        </article>
      </div>
    </div>
  );
};

export default PoliticaDePrivacidad;
