'use client';

import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const traditionalMethod = [
    "Depende de aula, horário fixo e disciplina",
    "Coloca a criança em “modo estudo” cedo demais",
    "Faz o pai depender de alguém que fale inglês",
    "Muitas vezes gera resistência, tédio ou pressão",
    "O inglês vira obrigação, não algo natural",
];

const linguaCasaMethod = [
    "Usa a rotina que a criança já vive",
    "Não exige aula, nem tempo extra",
    "Funciona mesmo que o pai não fale inglês",
    "Respeita o ritmo natural da criança",
    "O inglês vira parte da vida — não uma cobrança",
];

export function Comparison() {
    const handleScrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 sm:py-32">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-primary sm:text-4xl">
            O jeito comum de ensinar inglês × O jeito que respeita a criança
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="rounded-lg border bg-card/50 p-6 shadow-sm">
                <h3 className="text-xl font-headline font-bold text-center mb-6">❌ Jeito tradicional de ensinar inglês</h3>
                <ul className="space-y-4">
                    {traditionalMethod.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <X className="h-5 w-5 text-destructive mt-1 flex-shrink-0" />
                            <span className="text-muted-foreground">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
             <div className="rounded-lg border-2 border-primary bg-primary/5 p-6 shadow-lg">
                <h3 className="text-xl font-headline font-bold text-center text-primary mb-6">✅ Método da Rotina Ativa por Ambientes</h3>
                <ul className="space-y-4">
                    {linguaCasaMethod.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                            <span className="text-foreground/90">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        <div className="mt-16 text-center max-w-3xl mx-auto space-y-6 text-foreground/80 text-lg">
            <p className="font-semibold text-foreground/90 bg-accent/10 p-4 rounded-lg">Crianças não aprendem linguagem sentadas em uma cadeira. Elas aprendem vivendo, repetindo e associando.</p>
            <p>Quando o inglês entra no contexto certo, o aprendizado acontece sem esforço.</p>
            <p className="font-bold text-foreground">Não é sobre fazer mais. É sobre fazer do jeito certo para a idade certa.</p>
        </div>
        <div className="mt-16 text-center">
            <Button onClick={handleScrollToPricing} size="lg" variant="accent" className="rounded-full">
              Quero o jeito que respeita meu filho
            </Button>
        </div>
      </div>
    </section>
  );
}
