import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FuzzyText from '@/components/ui/FuzzyText';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: Ruta inexistente:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-background px-4 pt-32 pb-16">
      <div className="max-w-md space-y-5 text-center">
        <div className="flex justify-center overflow-hidden">
          <FuzzyText
            fontSize="clamp(4rem, 14vw, 6.5rem)"
            fontWeight={800}
            color="#17408B"
            baseIntensity={0.14}
            hoverIntensity={0.4}
          >
            404
          </FuzzyText>
        </div>
        <h1 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
          Página no encontrada
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          La dirección solicitada no existe o fue movida dentro del sitio de la E.E.S.T. N°7.
        </p>
        <Button asChild className="bg-primary font-semibold text-primary-foreground hover:bg-primary-dark">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
