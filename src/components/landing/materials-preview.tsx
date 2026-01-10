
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
    src: 'https://picsum.photos/seed/material1/1200/800',
    alt: 'Material de exemplo 1',
    hint: 'learning material',
  },
  {
    src: 'https://picsum.photos/seed/material2/1200/800',
    alt: 'Material de exemplo 2',
    hint: 'learning material',
  },
  {
    src: 'https://picsum.photos/seed/material3/1200/800',
    alt: 'Material de exemplo 3',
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
            className="w-full max-w-4xl"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent>
              {materials.map((material, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card>
                      <CardContent className="relative flex aspect-[3/2] items-center justify-center p-0">
                         <Image
                            src={material.src}
                            alt={material.alt}
                            fill
                            className="rounded-lg object-cover"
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
