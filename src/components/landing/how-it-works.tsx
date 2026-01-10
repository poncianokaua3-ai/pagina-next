'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CookingPot, Bath, BedDouble, Repeat, Smile, UserCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Cada ambiente ativa o inglês naturalmente',
    description: 'Em vez de sentar para “estudar”, o inglês entra nos lugares onde a criança já vive. O ambiente vira o “gatilho” do aprendizado.',
    examples: [
        { icon: <CookingPot className="h-5 w-5" />, text: 'Cozinha: alimentos e ações' },
        { icon: <Bath className="h-5 w-5" />, text: 'Banheiro: verbos do dia a dia' },
        { icon: <BedDouble className="h-5 w-5" />, text: 'Quarto: comandos e rotina noturna' },
    ]
  },
  {
    icon: <Repeat className="h-8 w-8 text-primary" />,
    title: 'A repetição acontece sem esforço',
    description: 'As palavras e frases se repetem naturalmente, todos os dias, nos mesmos contextos. Sem forçar e sem transformar em obrigação. É assim que crianças aprendem linguagem.',
  },
  {
    icon: <Smile className="h-8 w-8 text-primary" />,
    title: 'A criança aprende sem perceber',
    description: 'Para a criança, não é aula. É vida. Ela ouve, associa, repete e começa a reconhecer palavras sem sentir que está estudando inglês.',
  },
  {
    icon: <UserCheck className="h-8 w-8 text-primary" />,
    title: 'Você apenas segue o material',
    description: 'Você não precisa montar frases, saber inglês ou improvisar. O método te mostra o que fazer em cada momento, de forma simples e segura.',
  },
];

export function HowItWorks() {
    const handleScrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="how-it-works" className="py-20 sm:py-32">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-primary sm:text-4xl">
            Como seu filho aprende inglês sem você saber inglês
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tudo acontece dentro da rotina da casa — sem aula, sem estudo e sem pressão.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Card key={index} className="bg-card/50 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-col items-center text-center gap-4">
                {step.icon}
                <CardTitle className="font-headline">{step.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                <p>{step.description}</p>
                {step.examples && (
                    <div className="mt-4 space-y-2 text-sm">
                        {step.examples.map((example, i) => (
                            <div key={i} className="flex items-center justify-center gap-2">
                                {example.icon}
                                <span>{example.text}</span>
                            </div>
                        ))}
                    </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
         <div className="mt-16 text-center">
            <p className="text-xl font-semibold text-foreground/90 bg-accent/10 p-4 rounded-lg inline-block">
                Resultado: O inglês deixa de ser algo distante e passa a fazer parte da rotina — do jeito mais natural possível.
            </p>
        </div>
        <div className="mt-16 text-center">
            <Button onClick={handleScrollToPricing} size="lg" variant="accent" className="rounded-full">
              Quero começar agora
            </Button>
        </div>
      </div>
    </section>
  );
}
