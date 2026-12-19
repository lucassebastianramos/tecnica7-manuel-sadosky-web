import { Radio as RadioIcon, Mic, Users, Lightbulb, ExternalLink, ArrowRight, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/PageHeader';

const historicalRadios = [
  { name: 'Viveza Criolla', url: 'https://www.youtube.com/@VivezaCriolla1204' },
  { name: 'Revueltos', url: 'https://www.youtube.com/@revueltosoficial' },
  { name: 'El Último Remate', url: 'https://www.youtube.com/@ElUltimoRemate' },
  { name: 'Cortémosla', url: 'https://www.youtube.com/@cortemosla' },
  { name: 'Multivibes', url: 'https://www.youtube.com/@multivibes_tec7' },
  { name: 'Voces Rebeldes', url: 'https://www.youtube.com/@VocesRebeldes' },
  { name: 'Voz Popular', url: 'https://www.youtube.com/@vozpopular-pk9oy/' },
];

const objetivos = [
  {
    icon: Users,
    title: 'Ampliar trayectorias',
    description:
      'Diversificar las experiencias prácticas y comunicacionales para los estudiantes de la tecnicatura en Multimedios.',
  },
  {
    icon: Lightbulb,
    title: 'Herramienta pedagógica',
    description:
      'Canal de expresión reflexivo y creativo para abordar contenidos curriculares en formato radial y audiovisual.',
  },
  {
    icon: Mic,
    title: 'Trabajo en equipo',
    description:
      'Producción, operación técnica, guión, locución e investigación en espacios complementarios a la jornada escolar.',
  },
];

const Radio = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Proyecto Institucional · Multimedios"
        title="Radio"
        highlight="Escolar"
        description="Un espacio donde los estudiantes de Multimedios toman y dan la palabra, produciendo programas en vivo, entrevistas y cobertura escolar."
        breadcrumb={[{ label: 'Radio Escolar' }]}
      />

      <div className="container mx-auto space-y-12 py-12 lg:py-16">
        {/* Objetivos */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {objetivos.map((objetivo) => (
            <article key={objetivo.title} className="rounded-xl border border-border bg-card p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <objetivo.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-lg font-bold text-foreground">{objetivo.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{objetivo.description}</p>
            </article>
          ))}
        </section>

        {/* Proyecto Radial + Impacto */}
        <section className="grid gap-6 rounded-xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Nuestro proyecto
            </p>
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Un lugar donde toman y dan la palabra
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              La radio escolar amplía las trayectorias educativas de los estudiantes de Multimedios,
              incorporando producción de aire, operación de consola, entrevistas y edición multimedia.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Estimula la investigación, la expresión oral y el intercambio entre estudiantes,
              docentes y vecinos de Banfield, fortaleciendo el sentido de pertenencia institucional.
            </p>
          </div>

          <div className="space-y-5 rounded-lg border border-border bg-surface p-5 lg:col-span-5">
            <div>
              <h3 className="font-heading text-base font-bold text-foreground">Desarrollo personal</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                <li>&middot; Puesta en valor de capacidades comunicativas.</li>
                <li>&middot; Sentido de pertenencia y participación estudiantil.</li>
                <li>&middot; Expresión responsable frente al micrófono y la cámara.</li>
              </ul>
            </div>
            <div className="border-t border-border pt-4">
              <h3 className="font-heading text-base font-bold text-foreground">Aprendizaje colaborativo</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                <li>&middot; Producción conjunta entre cursos y docentes.</li>
                <li>&middot; Vinculación de la escuela técnica con la comunidad.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Canal Oficial en YouTube (reemplaza el iframe roto CHANNEL_ID) */}
        <section className="rounded-xl border border-slate-800 bg-slate-950 p-6 text-white sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-sky-300">
                <RadioIcon className="h-4 w-4" aria-hidden="true" />
                <span>Transmisiones y archivo</span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Escuchá y mirá las producciones en YouTube
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                Los programas en vivo, entrevistas y emisiones grabadas por los cursos de 7° año se
                publican en el canal de la escuela y en los canales propios de cada camada.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="w-full shrink-0 bg-white font-semibold text-slate-950 hover:bg-slate-100 sm:w-auto"
            >
              <a
                href="https://www.youtube.com/@Tecnica7Banfield"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
                <span>Canal de la Técnica 7</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>

        {/* Radios Históricas */}
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Archivo estudiantil
            </p>
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Radios Históricas de 7° Año
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Canales producidos por promociones anteriores de la tecnicatura en Multimedios.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {historicalRadios.map((radio) => (
              <a
                key={radio.name}
                href={radio.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50 hover:bg-surface/60"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <RadioIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-heading text-base font-bold text-foreground group-hover:text-primary">
                      {radio.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">Canal en YouTube</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="font-heading text-xl font-bold text-foreground">
                ¿Te interesa la comunicación y producción audiovisual?
              </h2>
              <p className="text-sm text-muted-foreground">
                Conocé el plan completo de la especialidad Técnico en Multimedios.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <Button asChild className="bg-primary font-semibold text-primary-foreground hover:bg-primary-dark">
                <Link to="/multimedios">
                  Ver Multimedios <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-border bg-card font-semibold">
                <Link to="/contacto">Consultar</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Radio;
