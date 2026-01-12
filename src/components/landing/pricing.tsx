import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Gift } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const baseFeatures = [
    "Guia principal em PDF",
    "Método da Rotina Ativa por Ambientes",
    "Guias práticos de aplicação",
    "Acesso imediato ao material"
];

const completeFeatures = [
    { text: "Bônus 1 — Frases Prontas para Pais que Não Falam Inglês", value: "R$ 19,90" },
    { text: "Bônus 2 — Como Motivar a Criança Sem Forçar", value: "R$ 19,90" },
    { text: "Bônus 3 — Rotina Pronta para Pais Sem Tempo", value: "R$ 29,90" },
    { text: "Bônus 4 — Erros Comuns que Fazem a Criança Rejeitar o Inglês", value: "R$ 19,90" },
    { text: "Bônus 5 — Checklist de Progresso da Criança", value: "R$ 9,90" }
];


export function Pricing() {
  const handleScrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 sm:py-32">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-primary sm:text-4xl">
            Escolha a melhor opção para você
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            <Card className="flex flex-col">
                <Image
                    src="https://i.ibb.co/B2YJC0Ym/Mockup-completo-e-pr.png"
                    alt="Mockup do Plano Básico"
                    width={600}
                    height={400}
                    className="rounded-t-lg object-cover"
                    data-ai-hint="product mockup"
                />
                <CardHeader>
                    <CardTitle className="font-headline" style={{ color: '#3A6EA5' }}>Plano Básico</CardTitle>
                    <CardDescription>Ideal para quem quer começar agora, de forma simples.</CardDescription>
                    <div className="pt-4">
                        <span className="text-4xl font-bold">R$ 17,90</span>
                        <span className="text-muted-foreground"> / pagamento único</span>
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 flex-grow">
                    {baseFeatures.map(feature => (
                        <div key={feature} className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-accent" />
                            <span className="text-muted-foreground">{feature}</span>
                        </div>
                    ))}
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full" style={{ backgroundColor: '#4FC590', color: 'white' }}>
                        <Link href="https://checkout.maisresultados.shop/VCCL1O8SCP31">Quero o Plano Básico</Link>
                    </Button>
                </CardFooter>
            </Card>
            <Card className="border-accent ring-2 ring-accent flex flex-col">
                 <Image 
                    src="https://i.ibb.co/NddLcghc/Acesso-Imediato.png"
                    alt="Mockup do Plano Completo com todos os bônus"
                    width={600}
                    height={400}
                    className="rounded-t-lg object-cover"
                    data-ai-hint="product mockup bundle"
                />
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="font-headline" style={{ color: '#3A6EA5' }}>Plano Completo</CardTitle>
                        <div className="text-xs font-semibold bg-accent text-accent-foreground px-2 py-1 rounded-full">MAIS ESCOLHIDO</div>
                    </div>
                    <CardDescription>A opção mais segura para quem quer clareza e continuidade.</CardDescription>
                    <div className="pt-4">
                        <span className="text-4xl font-bold">R$ 27,90</span>
                        <span className="text-muted-foreground"> / pagamento único</span>
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 flex-grow">
                     <div className="flex items-center gap-2">
                        <Check className="h-4 w-4" />
                        <span className="text-muted-foreground">Guia principal em PDF</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Check className="h-4 w-4" />
                        <span className="text-muted-foreground">Método da Rotina Ativa por Ambientes</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Check className="h-4 w-4" />
                        <span className="text-muted-foreground">Guias práticos de aplicação</span>
                    </div>
                     <div className="font-bold pt-2">+ Todos os bônus abaixo:</div>
                     {completeFeatures.map(feature => (
                        <div key={feature.text} className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2">
                                <Gift className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                                <span className="text-muted-foreground">{feature.text.replace(/^✔\s*/, '')}</span>
                            </div>
                            <span className="text-muted-foreground line-through text-xs">{feature.value}</span>
                        </div>
                    ))}
                </CardContent>
                <CardFooter>
                     <Button asChild className="w-full" variant="accent">
                        <Link href="https://checkout.maisresultados.shop/VCCL1O8SCP32">Quero o Plano Completo</Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
      </div>
    </section>
  );
}
