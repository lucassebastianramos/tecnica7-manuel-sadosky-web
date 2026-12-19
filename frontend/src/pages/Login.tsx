import { useState } from 'react';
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
import escudotec from '@/assets/escudotec.png';

const loginSchema = z.object({
  email: z.string().email({ message: 'Por favor, introducí un email válido.' }),
  password: z.string().min(1, { message: 'La contraseña no puede estar vacía.' }),
});

const forgotSchema = z.object({
  email: z.string().email({ message: 'Por favor, introducí un email válido.' }),
});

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
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-surface px-4 pt-32 pb-16">
      <Card className="w-full max-w-md border-border bg-card shadow-sm">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-surface p-2">
            <img src={escudotec} alt="Escudo E.E.S.T. N°7" className="h-full w-full object-contain" />
          </div>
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
    </div>
  );
}
