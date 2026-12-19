import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaNetworkWired,
  FaCamera,
  FaVideo,
  FaPalette,
  FaMicrophoneAlt,
  FaTerminal,
} from 'react-icons/fa';
import {
  SiAdobephotoshop,
  SiAdobepremierepro,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss3,
  SiReact,
  SiFigma,
} from 'react-icons/si';
import escudotec from '@/assets/optimized/escudotec.webp';

const loginSchema = z.object({
  email: z.string().email({ message: 'Por favor, introducí un email válido.' }),
  password: z.string().min(1, { message: 'La contraseña no puede estar vacía.' }),
});

const forgotSchema = z.object({
  email: z.string().email({ message: 'Por favor, introducí un email válido.' }),
});

const floatingIcons = [
  { Icon: FaCode, size: 64, x: '6%', y: '18%', duration: 11, delay: 0 },
  { Icon: FaLaptopCode, size: 56, x: '82%', y: '16%', duration: 13, delay: 0.6 },
  { Icon: FaDatabase, size: 52, x: '12%', y: '72%', duration: 12, delay: 1.1 },
  { Icon: FaNetworkWired, size: 62, x: '84%', y: '68%', duration: 14, delay: 0.4 },
  { Icon: FaCamera, size: 56, x: '70%', y: '82%', duration: 12.5, delay: 0.9 },
  { Icon: FaVideo, size: 50, x: '24%', y: '48%', duration: 13.5, delay: 0.8 },
  { Icon: FaPalette, size: 58, x: '16%', y: '86%', duration: 11.5, delay: 1.4 },
  { Icon: FaMicrophoneAlt, size: 52, x: '74%', y: '40%', duration: 12.2, delay: 0.5 },
  { Icon: FaTerminal, size: 46, x: '46%', y: '14%', duration: 13.8, delay: 1.2 },
  { Icon: SiJavascript, size: 46, x: '58%', y: '84%', duration: 11.8, delay: 0.3 },
  { Icon: SiPython, size: 44, x: '68%', y: '24%', duration: 12.8, delay: 1.0 },
  { Icon: SiReact, size: 52, x: '9%', y: '42%', duration: 14.2, delay: 1.3 },
  { Icon: SiHtml5, size: 44, x: '32%', y: '22%', duration: 12.4, delay: 0.7 },
  { Icon: SiCss3, size: 44, x: '28%', y: '74%', duration: 13.1, delay: 1.1 },
  { Icon: SiAdobephotoshop, size: 46, x: '88%', y: '46%', duration: 11.6, delay: 1.5 },
  { Icon: SiAdobepremierepro, size: 42, x: '38%', y: '86%', duration: 13.4, delay: 0.9 },
  { Icon: SiFigma, size: 46, x: '78%', y: '56%', duration: 12.6, delay: 1.2 },
];

const loginUser = async (values: z.infer<typeof loginSchema>) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Error al iniciar sesión');
  }

  return response.json();
};

const forgotPassword = async (values: z.infer<typeof forgotSchema>) => {
  const response = await fetch('/api/auth/forgot-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Error al solicitar recuperación');
  }

  return response.json();
};

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [view, setView] = useState<'login' | 'forgot'>('login');

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      login(data.token, data.user);
      toast.success('¡Bienvenido!');
      navigate('/admin');
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const forgotMutation = useMutation({
    mutationFn: forgotPassword,
    onSuccess: () => {
      toast.success('Revisá tu correo para recuperar tu contraseña.');
      setView('login');
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const forgotForm = useForm<z.infer<typeof forgotSchema>>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: '' },
  });

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-surface px-4 pt-32 pb-16">
      {/* Fondo animado sutil de íconos de Programación y Multimedios */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {floatingIcons.map(({ Icon, size, x, y, duration, delay }, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/[0.08]"
            style={{ left: x, top: y }}
            animate={{
              y: [0, 18, -18, 0],
              x: [0, 10, -10, 0],
              rotate: [0, 8, -8, 0],
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay,
            }}
          >
            <Icon size={size} />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        <Card className="w-full border-border bg-card/95 shadow-lg backdrop-blur-sm">
          <CardHeader className="space-y-3 text-center">
            <motion.div
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.2 }}
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-surface p-2"
            >
              <img src={escudotec} alt="Escudo E.E.S.T. N°7" className="h-full w-full object-contain" />
            </motion.div>
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
                E.E.S.T. N°7 &ldquo;Manuel Sadosky&rdquo;
              </p>
              <CardTitle className="font-heading text-2xl font-bold text-foreground">
                {view === 'login' ? 'Acceso Institucional' : 'Recuperar Contraseña'}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {view === 'login'
                  ? 'Ingresá con tu cuenta de campus o administración.'
                  : 'Ingresá tu email para recibir las instrucciones de recuperación.'}
              </p>
            </div>
          </CardHeader>

          <CardContent>
            {view === 'login' ? (
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit((v) => loginMutation.mutate(v))} className="space-y-4">
                  <FormField
                    control={loginForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="tu@email.com"
                            type="email"
                            {...field}
                            disabled={loginMutation.isPending}
                            className="bg-background"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={loginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">Contraseña</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            placeholder="••••••••"
                            {...field}
                            disabled={loginMutation.isPending}
                            className="bg-background"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark"
                    disabled={loginMutation.isPending}
                  >
                    {loginMutation.isPending ? 'Ingresando...' : 'Ingresar'}
                  </Button>
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      className="text-xs font-medium text-primary hover:underline"
                      onClick={() => setView('forgot')}
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                </form>
              </Form>
            ) : (
              <Form {...forgotForm}>
                <form onSubmit={forgotForm.handleSubmit((v) => forgotMutation.mutate(v))} className="space-y-4">
                  <FormField
                    control={forgotForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="tu@email.com"
                            type="email"
                            {...field}
                            disabled={forgotMutation.isPending}
                            className="bg-background"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary-dark"
                    disabled={forgotMutation.isPending}
                  >
                    {forgotMutation.isPending ? 'Enviando...' : 'Enviar enlace de recuperación'}
                  </Button>
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      className="text-xs font-medium text-primary hover:underline"
                      onClick={() => setView('login')}
                    >
                      Volver a iniciar sesión
                    </button>
                  </div>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
