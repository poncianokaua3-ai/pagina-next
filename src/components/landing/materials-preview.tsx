
'use client';

import * as React from 'react';
import Image from 'next/image';
import Autoplay from 'embla-carousel-autoplay';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const materials = [
  {
    src: 'https://i.ibb.co/5WZGPsR1/O-c-rebro-infantil-n-o-aprende-como-o-de-um-adulto.jpg',
    alt: 'Material sobre como o cérebro infantil aprende',
    hint: 'learning material',
  },
  {
    src: 'https://i.ibb.co/kg7yy04z/O-c-rebro-infantil-n-o-aprende-como-o-de-um-adulto-1.jpg',
    alt: 'Página do material sobre aprendizado infantil',
    hint: 'learning material',
  },
  {
    src: 'https://i.ibb.co/wFHjQW9y/O-c-rebro-infantil-n-o-aprende-como-o-de-um-adulto.png',
    alt: 'Exemplo prático do material de ensino',
    hint: 'learning material',
  },
];

export function MaterialsPreview() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <section className="py-20 sm:py-32">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-primary sm:text-4xl">
            Veja um dos materiais que você vai receber na prática
          </h2>
        </div>
        <div className="mt-16 flex justify-center">
          <Carousel
            plugins={[plugin.current]}
            className="w-full max-w-lg"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent>
              {materials.map((material, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card>
                      <CardContent className="relative flex aspect-[7/10] items-center justify-center p-0">
                         <Image
                            src={material.src}
                            alt={material.alt}
                            fill
                            className="rounded-lg object-contain"
                            data-ai-hint={material.hint}
                         />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
