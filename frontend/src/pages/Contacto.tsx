import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  AlertCircle,
  CheckCircle,
  Facebook,
  Instagram,
  ExternalLink,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import PageHeader from '@/components/PageHeader';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const ContactoPage = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    Email: '',
    telefono: '',
    asunto: '',
    comentario: '',
  });
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const contactInfo = [
    {
      icon: Mail,
      title: 'Correos oficiales',
      details: ['tecnica7lomasdezamora@abc.gob.ar', 'eet7lz@yahoo.com.ar'],
      description: 'Consultas institucionales y administrativas',
      isEmail: true,
    },
    {
      icon: MapPin,
      title: 'Dirección',
      details: ['Manuel Acevedo 1864, Banfield', 'Provincia de Buenos Aires'],
      description: 'A 4 cuadras de la estación Banfield',
      isEmail: false,
    },
    {
      icon: Clock,
      title: 'Horarios de Secretaría',
      details: ['Lunes a Viernes: 07:30 a 18:00 hs', 'Sábados y Domingos: Cerrado'],
      description: 'Atención presencial',
      isEmail: false,
    },
  ];

  const socialLinks = [
    {
      icon: Instagram,
      name: 'Instagram',
      handle: '@tecnica7ldz',
      url: 'https://www.instagram.com/tecnica7ldz/',
    },
    {
      icon: Facebook,
      name: 'Facebook',
      handle: 'Técnica 7 Banfield',
      url: 'https://www.facebook.com/tecnica7.banfield.3',
    },
  ];

  const faqItems = [
    {
      question: '¿Cuáles son los requisitos de inscripción?',
      answer:
        'Necesitás descargar la planilla oficial de la DGCyE (disponible en la sección Inscripciones) y presentarla en Secretaría junto a DNI, CUIL, partida de nacimiento, certificado de vacunas y constancia de estudios.',
    },
    {
      question: '¿La escuela tiene algún costo?',
      answer:
        'No. Somos una escuela secundaria técnica pública y gratuita de la Provincia de Buenos Aires. Solo existe una colaboración voluntaria a la cooperadora escolar para insumos de taller.',
    },
    {
      question: '¿Qué título obtengo al egresar?',
      answer:
        'Al completar los 7 años obtenés el título oficial con validez nacional de Técnico en Programación o Técnico en Multimedios, según la orientación elegida.',
    },
    {
      question: '¿Hay pasantías o prácticas profesionalizantes?',
      answer:
        'Sí. En 7° año los estudiantes realizan prácticas profesionalizantes en empresas y organismos locales aplicando los conocimientos adquiridos en la tecnicatura.',
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.nombre || !formData.Email || !formData.comentario) {
      setStatus({
        loading: false,
        error: 'Por favor, completá todos los campos obligatorios.',
        success: '',
      });
      return;
    }
    setStatus({ loading: true, error: '', success: '' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Error al enviar el formulario.');
      }
      setStatus({ loading: false, error: '', success: data.message });
      setFormData({ nombre: '', Email: '', telefono: '', asunto: '', comentario: '' });
    } catch (error) {
      setStatus({
        loading: false,
        error: error instanceof Error ? error.message : 'Error al enviar el formulario.',
        success: '',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge="Secretaría y Consultas"
        title="Contactá a la"
        highlight="Técnica 7"
        description="¿Tenés consultas sobre inscripciones, vacantes o especialidades? Escribinos a los canales oficiales o acercate a nuestra sede en Banfield."
        breadcrumb={[{ label: 'Contacto' }]}
      />

      <section id="contacto" className="py-12 lg:py-16">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Contact Information & Map */}
            <div className="min-w-0 space-y-8 lg:col-span-6">
              <div className="space-y-4">
                <h2 className="font-heading text-2xl font-bold text-foreground">
                  Información de Contacto
                </h2>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="grid gap-4"
                >
                  {contactInfo.map((info) => (
                    <motion.div key={info.title} variants={staggerItem} whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
                      <Card className="card-elegant">
                        <CardContent className="p-5">
                          <div className="flex items-start gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                              <info.icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div className="min-w-0 space-y-1">
                              <h3 className="font-heading text-base font-bold text-foreground">
                                {info.title}
                              </h3>
                              <div className="space-y-0.5">
                                {info.details.map((detail) =>
                                  info.isEmail ? (
                                    <a
                                      key={detail}
                                      href={`mailto:${detail}`}
                                      className="block break-all text-sm font-medium text-primary hover:underline sm:break-normal"
                                    >
                                      {detail}
                                    </a>
                                  ) : (
                                    <p key={detail} className="text-sm font-medium text-foreground">
                                      {detail}
                                    </p>
                                  )
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground">{info.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Social Media */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="space-y-4"
              >
                <h2 className="font-heading text-xl font-bold text-foreground">Redes oficiales</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {socialLinks.map((link) => (
                    <motion.a
                      key={link.name}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-surface/60"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <link.icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground">{link.name}</p>
                          <p className="truncate text-xs text-muted-foreground">{link.handle}</p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              {/* Map */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <Card className="card-elegant overflow-hidden">
                <div className="flex flex-col justify-between gap-2 border-b border-border bg-surface p-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-2 text-xs font-semibold text-foreground sm:items-center sm:text-sm">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary sm:mt-0" aria-hidden="true" />
                    <span>
                      Manuel Acevedo 1864, Banfield &middot; Provincia de Buenos Aires (a 4 cuadras de la estación)
                    </span>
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
                    height="340"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de Manuel Acevedo 1864, Banfield, Provincia de Buenos Aires"
                  />
                </CardContent>
              </Card>
              </motion.div>
            </div>

            {/* Contact Form & FAQ */}
            <div className="min-w-0 space-y-8 lg:col-span-6">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <Card className="card-elegant">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2.5 font-heading text-xl text-foreground sm:text-2xl">
                    <MessageCircle className="h-5 w-5 text-primary" aria-hidden="true" />
                    <span>Envianos un Mensaje</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="nombre" className="text-sm font-medium text-foreground">
                          Nombre *
                        </label>
                        <Input
                          id="nombre"
                          name="nombre"
                          value={formData.nombre}
                          onChange={handleChange}
                          placeholder="Tu nombre completo"
                          className="bg-background"
                          required
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="Email" className="text-sm font-medium text-foreground">
                          Email *
                        </label>
                        <Input
                          id="Email"
                          name="Email"
                          type="email"
                          value={formData.Email}
                          onChange={handleChange}
                          placeholder="tu@email.com"
                          className="bg-background"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="telefono" className="text-sm font-medium text-foreground">
                        Teléfono (opcional)
                      </label>
                      <Input
                        id="telefono"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        placeholder="Tu teléfono de contacto"
                        className="bg-background"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="asunto" className="text-sm font-medium text-foreground">
                        Asunto
                      </label>
                      <Input
                        id="asunto"
                        name="asunto"
                        value={formData.asunto}
                        onChange={handleChange}
                        placeholder="¿En qué podemos ayudarte?"
                        className="bg-background"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="comentario" className="text-sm font-medium text-foreground">
                        Mensaje *
                      </label>
                      <Textarea
                        id="comentario"
                        name="comentario"
                        value={formData.comentario}
                        onChange={handleChange}
                        placeholder="Contanos sobre tu consulta..."
                        rows={5}
                        className="resize-none bg-background"
                        required
                      />
                    </div>

                    {status.error && (
                      <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <p>{status.error}</p>
                      </div>
                    )}
                    {status.success && (
                      <div className="flex items-start gap-2 rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-800">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <p>{status.success}</p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark"
                      size="lg"
                      disabled={status.loading}
                    >
                      {status.loading ? (
                        'Enviando...'
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                          Enviar Mensaje
                        </>
                      )}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      * Campos obligatorios. También podés escribir directamente a nuestros correos oficiales.
                    </p>
                  </form>
                </CardContent>
              </Card>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                <Card className="card-elegant">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl text-foreground sm:text-2xl">
                      Preguntas Frecuentes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {faqItems.map((item, index) => (
                        <AccordionItem value={`item-${index}`} key={item.question}>
                          <AccordionTrigger className="text-left text-sm font-semibold sm:text-base">
                            {item.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                            {item.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactoPage;
