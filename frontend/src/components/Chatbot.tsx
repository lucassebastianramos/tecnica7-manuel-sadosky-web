import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface ChatbotProps {
  defaultOpen?: boolean;
}

const Chatbot = ({ defaultOpen = false }: ChatbotProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSessionId(`session_${Date.now()}_${Math.random().toString(36).substring(2)}`);
    setMessages([
      {
        role: 'model',
        text: '¡Hola! Soy el asistente de la E.E.S.T. N°7 "Manuel Sadosky". ¿En qué puedo orientarte?',
      },
    ]);
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: inputValue };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: inputValue,
          history: (() => {
            const mapped = messages.map((msg) => ({
              role: msg.role,
              parts: [{ text: msg.text }],
            }));
            const firstUserIdx = mapped.findIndex((m) => m.role === 'user');
            if (firstUserIdx === -1) return [];
            return mapped.slice(firstUserIdx);
          })(),
          sessionId,
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: 'model', text: data.response }]);
    } catch (error) {
      console.error('Error sending message:', error);
      const lower = userMessage.text.toLowerCase();
      let fallbackText =
        'Soy el asistente virtual de la E.E.S.T. N°7 "Manuel Sadosky" de Banfield. ¿En qué puedo orientarte?';
      if (lower.includes('inscrip')) {
        fallbackText =
          'Las inscripciones corresponden al próximo ciclo lectivo. Podés descargar la planilla oficial de la DGCyE en la sección "Inscripciones" de nuestra web y presentarla en la Secretaría (Manuel Acevedo 1864, Banfield).';
      } else if (lower.includes('carrera') || lower.includes('orientaci') || lower.includes('especialidad')) {
        fallbackText =
          'La E.E.S.T. N°7 ofrece dos especialidades técnicas de Ciclo Superior: Técnico en Programación y Técnico en Multimedios (ambas de 4 años), precedidas por los 3 años de Ciclo Básico común.';
      } else if (
        lower.includes('contacto') ||
        lower.includes('donde') ||
        lower.includes('direcci') ||
        lower.includes('ubicaci') ||
        lower.includes('mail') ||
        lower.includes('correo')
      ) {
        fallbackText =
          'Estamos ubicados en Manuel Acevedo 1864, Banfield, Provincia de Buenos Aires (a 4 cuadras de la estación). Correos oficiales: tecnica7lomasdezamora@abc.gob.ar / eet7lz@yahoo.com.ar. Horario: lunes a viernes de 07:30 a 18:00 hs.';
      } else if (lower.includes('telefono') || lower.includes('celular') || lower.includes('whatsapp')) {
        fallbackText =
          'Actualmente la escuela no cuenta con líneas telefónicas activas. La comunicación oficial se realiza por correo electrónico (tecnica7lomasdezamora@abc.gob.ar / eet7lz@yahoo.com.ar) o personalmente en Secretaría (Manuel Acevedo 1864, Banfield).';
      } else if (lower.includes('horario')) {
        fallbackText =
          'Los horarios generales son: Turno Mañana de 07:30 a 12:00 hs y Turno Tarde de 13:00 a 17:30 hs, con contraturnos de talleres y laboratorios según la división.';
      } else if (lower.includes('historia')) {
        fallbackText =
          'Fundada en 1911, la E.E.S.T. N°7 cuenta con más de un siglo de trayectoria en Banfield, llevando con orgullo el nombre del científico argentino Dr. Manuel Sadosky.';
      } else if (lower.includes('instagram') || lower.includes('redes') || lower.includes('red social')) {
        fallbackText =
          'Nuestro Instagram oficial es @tecnica7ldz (https://www.instagram.com/tecnica7ldz/).';
      } else if (lower.includes('web') || lower.includes('sitio') || lower.includes('pagina')) {
        fallbackText = 'El sitio web oficial de la institución es https://tecnica7ldz.edu.ar.';
      }
      setMessages((prev) => [...prev, { role: 'model', text: fallbackText }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    '¿Cuándo abren las inscripciones?',
    '¿Qué carreras hay?',
    '¿Cómo contacto a la escuela?',
    '¿Cuáles son los horarios?',
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 z-50 h-[min(460px,calc(100dvh-7rem))] w-[calc(100vw-2rem)] max-w-[360px] sm:bottom-24 sm:right-6"
          >
            <Card className="flex h-full flex-col border-border bg-white shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border bg-slate-950 px-4 py-3 text-white rounded-t-lg">
                <div className="flex items-center gap-2.5">
                  <Bot className="h-5 w-5 text-slate-200" aria-hidden="true" />
                  <div>
                    <CardTitle className="font-heading text-sm font-semibold text-white">
                      Asistente Institucional
                    </CardTitle>
                    <p className="text-[11px] text-slate-400">E.E.S.T. N°7 &middot; Consultas rápidas</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 text-slate-300 hover:bg-white/10 hover:text-white"
                  aria-label="Cerrar asistente"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </Button>
              </CardHeader>

              <CardContent className="flex-1 overflow-y-auto p-4" ref={chatContainerRef}>
                <div className="space-y-3.5">
                  {messages.length === 1 && (
                    <div className="flex flex-wrap gap-1.5 pb-1">
                      {suggestions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-left text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                          onClick={() => setInputValue(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'justify-end' : ''}`}
                    >
                      {msg.role === 'model' && (
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Bot className="h-4 w-4" aria-hidden="true" />
                        </div>
                      )}
                      <div
                        className={`max-w-[82%] break-words rounded-lg px-3 py-2 text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'border border-border bg-surface text-foreground'
                        }`}
                      >
                        <p>{msg.text}</p>
                      </div>
                      {msg.role === 'user' && (
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
                          <User className="h-4 w-4" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex items-start gap-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Bot className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-muted-foreground">
                        Escribiendo…
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>

              <CardFooter className="border-t border-border p-3">
                <form onSubmit={handleSendMessage} className="flex w-full items-center gap-2">
                  <Input
                    type="text"
                    placeholder="Escribí tu consulta..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="flex-1 bg-background text-sm"
                    disabled={isLoading}
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={isLoading}
                    className="shrink-0 bg-primary text-primary-foreground hover:bg-primary-dark"
                    aria-label="Enviar mensaje"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </form>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
        <Button
          size="icon"
          className="h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 hover:bg-primary-dark"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Cerrar asistente virtual' : 'Abrir asistente virtual'}
        >
          {isOpen ? (
            <X className="h-6 w-6 text-white" aria-hidden="true" />
          ) : (
            <MessageSquare className="h-6 w-6 text-white" aria-hidden="true" />
          )}
        </Button>
      </div>
    </>
  );
};

export default Chatbot;
