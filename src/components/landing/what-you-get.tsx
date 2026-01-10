import { FileText, Home, Puzzle, Clock, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const deliverables = [
  {
    icon: <FileText className="h-6 w-6 text-primary" />,
    title: 'Guia Principal — Inglês Sem Saber Inglês',
    description: 'Um guia prático e direto, criado para pais que não falam inglês, com orientações simples para inserir o inglês na rotina da casa de forma natural, segura e sem medo de ensinar errado.',
  },
  {
    icon: <Home className="h-6 w-6 text-primary" />,
    title: 'Guia da Rotina Ativa por Ambientes',
    description: 'Você recebe a estrutura completa do Método da Rotina Ativa por Ambientes, com orientações claras para aplicar o inglês em cada espaço da casa, como:\nCozinha\nBanheiro\nQuarto\nMomentos do dia a dia\n\nTudo pensado para que o inglês entre na vida da criança sem virar aula.',
  },
  {
    icon: <Puzzle className="h-6 w-6 text-primary" />,
    title: 'Guias Práticos de Aplicação',
    description: 'Materiais simples e organizados para você saber exatamente o que fazer em cada momento, sem precisar improvisar.',
  },
  {
    icon: <Sparkles className="h-6 w-6 text-primary" />,
    title: 'Guia de Frases Prontas por Situação',
    description: 'Frases organizadas por situações do dia a dia, para que você saiba o que expor ao seu filho, sem criar nada do zero.',
  },
  {
    icon: <Clock className="h-6 w-6 text-primary" />,
    title: 'Plano de Aplicação de 4 Semanas',
    description: 'Um plano prático para aplicar o método de forma leve e progressiva, respeitando o ritmo da criança e trazendo resultados visíveis.',
  },
];

export function WhatYouGet() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
            O que você vai receber
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Um conjunto de ferramentas completo para você começar hoje mesmo, com total segurança.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item) => (
              <Card key={item.title} className="bg-card/50">
                <CardHeader className="flex flex-row items-center gap-4">
                  {item.icon}
                  <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-line">{item.description}</p>
                </CardContent>
              </Card>
            ))}
        </div>
        <div className="mt-16 text-center">
            <p className="text-xl font-semibold text-foreground/90 bg-accent/10 p-4 rounded-lg inline-block">
            Você não recebe um “curso de inglês”. Você recebe um jeito novo de ensinar.
            </p>
        </div>
      </div>
    </section>
  );
}
