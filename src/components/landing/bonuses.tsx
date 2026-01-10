import { Gift } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const bonuses = [
  {
    title: 'Frases Prontas para Pais que Não Falam Inglês',
    description: 'Um guia com frases simples para usar no dia a dia, sem precisar montar frases ou ter medo de falar errado.',
    image: 'https://i.ibb.co/xSKCmySV/Mockup-de-um-guia-di.png',
  },
  {
    title: 'Como Motivar a Criança Sem Forçar',
    description: 'Um mini guia para manter o interesse da criança sem cobrança, pressão ou transformar o aprendizado em obrigação.',
    image: 'https://i.ibb.co/1yscN4k/Mockup-de-um-mini-gu.png',
  },
  {
    title: 'Rotina Pronta para Pais Sem Tempo',
    description: 'Sugestões simples para encaixar o inglês mesmo nos dias corridos, quando a rotina sai do controle.',
    image: 'https://i.ibb.co/Hp9dqxCf/Mockup-de-um-guia-di2.png',
  },
  {
    title: 'Erros Comuns que Fazem a Criança Rejeitar o Inglês',
    description: 'Um guia direto sobre o que não fazer, mesmo com boa intenção, para evitar que a criança crie rejeição ao idioma.',
    image: 'https://i.ibb.co/C5c8zd3J/Mockup-de-um-guia-di3.png',
  },
  {
    title: 'Checklist de Progresso da Criança',
    description: 'Um material simples para acompanhar pequenas evoluções reais, sem testes, cobranças e sem pressão.',
    image: 'https://i.ibb.co/gZrkFDyR/Mockup-de-um-guia-di4.png',
  },
];

export function Bonuses() {
  return (
    <section className="py-20 sm:py-32 bg-card">
      <div className="container">
        <div className="text-center">
          <Badge variant="accent" className="text-sm">Bônus Exclusivos</Badge>
          <h2 className="text-3xl font-headline font-bold tracking-tight text-primary sm:text-4xl mt-4">
            E não é só isso. Você ainda leva...
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {bonuses.slice(0, 3).map((bonus, index) => (
            <Card key={index} className="flex flex-col">
               <Image
                src={bonus.image}
                alt={`Mockup do ${bonus.title}`}
                width={600}
                height={400}
                className="rounded-t-lg object-cover"
                data-ai-hint="product mockup"
              />
              <CardHeader>
                <CardTitle className="text-lg font-headline font-semibold text-foreground flex items-center gap-2">
                  <Gift className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Bônus #{index + 1}: {bonus.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{bonus.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
         <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:col-start-2 lg:grid-cols-2 lg:col-start-2">
          {bonuses.slice(3).map((bonus, index) => (
             <Card key={index} className="flex flex-col md:max-w-md md:mx-auto lg:max-w-none">
               <Image
                src={bonus.image}
                alt={`Mockup do ${bonus.title}`}
                width={600}
                height={400}
                className="rounded-t-lg object-cover"
                data-ai-hint="product mockup"
              />
              <CardHeader>
                <CardTitle className="text-lg font-headline font-semibold text-foreground flex items-center gap-2">
                  <Gift className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Bônus #{index + 4}: {bonus.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{bonus.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
