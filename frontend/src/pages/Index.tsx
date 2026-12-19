import { lazy, Suspense, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import CarrerasSection from '@/components/CarrerasSection';
import FeaturesSection from '@/components/FeaturesSection';
import NoticiasSection from '@/components/NoticiasSection';
import TestimoniosSection from '@/components/TestimoniosSection';

const LazyChatbot = lazy(() => import('@/components/Chatbot'));

const Index = () => {
  const [chatLoaded, setChatLoaded] = useState(false);

  return (
    <div className="min-h-screen">
      <HeroSection />
      <CarrerasSection />
      <FeaturesSection />
      <NoticiasSection />
      <TestimoniosSection />
      {chatLoaded ? (
        <Suspense fallback={null}>
          <LazyChatbot defaultOpen />
        </Suspense>
      ) : (
        <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
          <button
            type="button"
            onClick={() => setChatLoaded(true)}
            aria-label="Abrir asistente virtual"
            className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <MessageSquare className="h-6 w-6 text-white" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Index;
