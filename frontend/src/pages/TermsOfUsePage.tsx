import PageHeader from '@/components/PageHeader';

const TermsOfUsePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Información Legal"
        title="Términos de"
        highlight="Uso"
        description='Condiciones generales de acceso y uso de la plataforma institucional de la E.E.S.T. N°7 "Manuel Sadosky".'
        breadcrumb={[{ label: 'Términos de Uso' }]}
      />

      <div className="container mx-auto py-12 lg:py-16">
        <article className="mx-auto max-w-4xl space-y-8 rounded-xl border border-border bg-card p-6 sm:p-10">
          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              1. Aceptación de los Términos
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Al acceder y utilizar el sitio web de la Escuela de Educación Secundaria Técnica N°7
              &ldquo;Manuel Sadosky&rdquo; (Banfield, Lomas de Zamora), usted acepta cumplir con estos
              términos de uso. Si no está de acuerdo con alguna parte de estos términos, le pedimos que
              no utilice nuestro sitio web.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              2. Uso del Contenido
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Todo el contenido publicado en este sitio web, incluyendo texto, imágenes, logotipos,
              fotografías y material multimedia, es propiedad de la E.E.S.T. N°7 &ldquo;Manuel
              Sadosky&rdquo; o se utiliza con los permisos correspondientes.
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground sm:text-base">
              <li>El contenido está protegido por las leyes de propiedad intelectual y derechos de autor.</li>
              <li>No está permitida la reproducción total o parcial sin autorización expresa.</li>
              <li>El contenido solo puede ser utilizado para fines informativos y educativos.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              3. Privacidad y Datos Personales
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Protegemos la privacidad de nuestros usuarios según la legislación vigente. La
              información personal recopilada a través de formularios se utiliza únicamente para los
              fines específicos indicados en cada caso:
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground sm:text-base">
              <li>Proceso de inscripción y matriculación.</li>
              <li>Comunicaciones institucionales.</li>
              <li>Gestión académica y administrativa.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              4. Responsabilidades del Usuario
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground sm:text-base">
              <li>Proporcionar información veraz y actualizada en los formularios.</li>
              <li>Utilizar el sitio de manera responsable y ética.</li>
              <li>No realizar acciones que puedan dañar o comprometer la seguridad del sitio.</li>
              <li>Respetar los derechos de propiedad intelectual.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              5. Enlaces Externos
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Nuestro sitio puede contener enlaces a sitios web de terceros (como el Portal ABC). No
              nos hacemos responsables por el contenido, políticas de privacidad o prácticas de sitios
              web externos.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              6. Modificaciones y Legislación Aplicable
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              La E.E.S.T. N°7 &ldquo;Manuel Sadosky&rdquo; se reserva el derecho de modificar estos
              términos en cualquier momento. Estos términos se rigen por las leyes de la República
              Argentina, con jurisdicción en los tribunales competentes del Departamento Judicial de
              Lomas de Zamora, Provincia de Buenos Aires.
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

export default TermsOfUsePage;
