'use client';

import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const benefits = [
  'Seu filho começa a reconhecer palavras e frases em inglês naturalmente, sem pressão ou cobrança.',
  'O inglês deixa de ser “hora de estudar” e vira parte do dia a dia, como escovar os dentes.',
  'Você ensina sem medo, sem culpa e sem precisar saber inglês.',
  'Seu filho aprende brincando, ouvindo e repetindo — do jeito que criança aprende de verdade.',
  'Você para de adiar e sente alívio por finalmente ter começado do jeito certo.',
  'Em poucas semanas, você já percebe sinais claros de progresso — e isso motiva a continuar.',
];

export function Benefits() {
    const handleScrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 sm:py-32 bg-card">
      <div className="container">
        <div className="lg:text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-primary sm:text-4xl">
            O que muda quando o inglês entra na rotina
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Não é sobre formar um pequeno tradutor. É sobre criar familiaridade, segurança e interesse.
          </p>
        </div>
        <div className="mt-12">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle2 className="h-6 w-6 text-accent" />
                </div>
                <p className="text-foreground/90">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 text-center">
            <p className="text-lg font-semibold text-primary-foreground bg-primary p-4 rounded-lg inline-block">
                Porque quando o inglês entra cedo, não vira trauma. Vira algo normal.
            </p>
        </div>
        <div className="mt-16 text-center">
            <Button onClick={handleScrollToPricing} size="lg" variant="accent" className="rounded-full">
              Quero ver essa mudança
            </Button>
        </div>
      </div>
    </section>
  );
}
