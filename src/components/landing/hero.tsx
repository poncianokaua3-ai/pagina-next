'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function Hero() {
  const handleScrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full pt-12 pb-20 md:pt-20 md:pb-32 bg-card overflow-hidden">
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-headline font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
            Você não precisa saber inglês para ensinar inglês ao seu filho.
          </h1>
          <div className="mt-8">
            <Image
              src="https://i.ibb.co/PGXHrmXr/Acesso-Imediato-1.png"
              alt="Pai ensinando filho"
              width={800}
              height={400}
              className="rounded-lg shadow-lg mx-auto"
              data-ai-hint="parent teaching child"
            />
          </div>
          <p className="mt-8 text-lg leading-8 text-foreground/80">
            O método simples para pais que não falam inglês ensinarem seus filhos de 4 a 6 anos,
            usando apenas a rotina do dia a dia, sem aulas, sem pressão e sem medo de ensinar errado.
          </p>
           <div className="mt-10">
             <p className="text-foreground/70 italic max-w-2xl mx-auto">
                Talvez você já tenha pensado nisso… Você sabe que inglês é importante. Mas trava toda vez que pensa em começar. Não por falta de vontade. Mas por medo de ensinar errado. Ou por achar que, sem saber inglês, simplesmente não dá.
             </p>
             <p className="mt-4 font-semibold text-foreground">
                A verdade é que o problema nunca foi você. Foi o jeito errado de tentar ensinar.
             </p>
           </div>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button onClick={handleScrollToPricing} size="lg" variant="accent" className="rounded-full">
              Quero ensinar inglês sem saber inglês
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
