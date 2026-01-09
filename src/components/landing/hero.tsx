import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section className="relative w-full py-20 md:py-32 bg-card overflow-hidden">
       {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover opacity-10"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Inglês Sem Saber Inglês
          </h1>
          <p className="mt-6 text-lg leading-8 text-foreground/80">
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
            <Button asChild size="lg" variant="accent">
              <Link href="#pricing">Quero ensinar inglês sem saber inglês</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#how-it-works">Saber Mais</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
