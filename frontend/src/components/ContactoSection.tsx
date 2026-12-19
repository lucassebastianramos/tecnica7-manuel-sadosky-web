import { Mail, MapPin, Clock, Send, MessageCircle, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const ContactoSection = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Correos oficiales',
      details: ['tecnica7lomasdezamora@abc.gob.ar', 'eet7lz@yahoo.com.ar'],
      description: 'Consultas institucionales y administrativas',
    },
    {
      icon: MapPin,
      title: 'Dirección',
      details: ['Manuel Acevedo 1864, Banfield', 'Provincia de Buenos Aires'],
      description: 'A 4 cuadras de la estación Banfield',
    },
    {
      icon: Clock,
      title: 'Horarios de Secretaría',
      details: ['Lunes a Viernes: 07:30 a 18:00 hs', 'Sábados y Domingos: Cerrado'],
      description: 'Atención presencial',
    },
  ];

  return (
    <section id="contacto" className="bg-background py-16 lg:py-24">
      <div className="container mx-auto">
        <div className="mb-12 max-w-2xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Contacto
          </p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Contactanos
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            ¿Tenés dudas sobre nuestras carreras o el proceso de inscripción? Comunicate con nuestra Secretaría.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0 space-y-6">
            <div className="grid gap-4">
              {contactInfo.map((info) => (
                <Card key={info.title} className="card-elegant">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <info.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <h3 className="font-heading text-base font-bold text-foreground">{info.title}</h3>
                        {info.details.map((detail) => (
                          <p key={detail} className="break-all text-sm font-medium text-foreground sm:break-normal">
                            {detail}
                          </p>
                        ))}
                        <p className="text-xs text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="card-elegant overflow-hidden">
              <div className="flex flex-col justify-between gap-2 border-b border-border bg-surface p-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-2 text-xs font-semibold text-foreground sm:items-center sm:text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary sm:mt-0" aria-hidden="true" />
                  <span>Manuel Acevedo 1864, Banfield &middot; Provincia de Buenos Aires (a 4 cuadras de la estación)</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Manuel+Acevedo+1864,+Banfield,+Provincia+de+Buenos+Aires"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <CardContent className="p-0">
                <iframe
                  src="https://maps.google.com/maps?q=Manuel+Acevedo+1864,+Banfield,+Provincia+de+Buenos+Aires&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Manuel Acevedo 1864, Banfield, Provincia de Buenos Aires"
                />
              </CardContent>
            </Card>
          </div>

          <div className="min-w-0 space-y-6">
            <Card className="card-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2.5 font-heading text-xl text-foreground">
                  <MessageCircle className="h-5 w-5 text-primary" aria-hidden="true" />
                  <span>Envianos un Mensaje</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">Nombre *</label>
                    <Input placeholder="Tu nombre completo" className="bg-background" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">Email *</label>
                    <Input type="email" placeholder="tu@email.com" className="bg-background" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Asunto</label>
                  <Input placeholder="¿En qué podemos ayudarte?" className="bg-background" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Mensaje *</label>
                  <Textarea placeholder="Contanos sobre tu consulta..." rows={5} className="resize-none bg-background" />
                </div>

                <Button className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark" size="lg">
                  <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                  Enviar Mensaje
                </Button>
              </CardContent>
            </Card>

            <Button
              asChild
              variant="outline"
              className="w-full border-border bg-card font-semibold text-foreground hover:border-primary hover:text-primary"
              size="lg"
            >
              <a href="mailto:tecnica7lomasdezamora@abc.gob.ar">
                <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                Escribir a tecnica7lomasdezamora@abc.gob.ar
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactoSection;
