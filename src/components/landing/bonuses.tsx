import { Gift } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const bonuses = [
  {
    title: 'Frases Prontas para Pais que Não Falam Inglês',
    description: 'Um guia com frases simples para usar no dia a dia, sem precisar montar frases ou ter medo de falar errado.',
  },
  {
    title: 'Como Motivar a Criança Sem Forçar',
    description: 'Um mini guia para manter o interesse da criança sem cobrança, pressão ou transformar o aprendizado em obrigação.',
  },
  {
    title: 'Rotina Pronta para Pais Sem Tempo',
    description: 'Sugestões simples para encaixar o inglês mesmo nos dias corrididos, quando a rotina sai do controle.',
  },
  {
    title: 'Erros Comuns que Fazem a Criança Rejeitar o Inglês',
    description: 'Um guia direto sobre o que não fazer, mesmo com boa intenção, para evitar que a criança crie rejeição ao idioma.',
  },
  {
    title: 'Checklist de Progresso da Criança',
    description: 'Um material simples para acompanhar pequenas evoluções reais, sem testes, cobranças e sem pressão.',
  },
];

export function Bonuses() {
  return (
    <section className="py-20 sm:py-32 bg-card">
      <div className="container">
        <div className="text-center">
          <Badge variant="accent" className="text-sm">Bônus Exclusivos</Badge>
          <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl mt-4">
            E não é só isso. Você ainda leva...
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {bonuses.map((bonus, index) => (
            <div key={index} className="flex gap-6 items-start">
              <div className="flex-shrink-0 p-3 bg-accent/10 rounded-full">
                <Gift className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-headline font-semibold text-foreground">
                  Bônus #{index + 1}: {bonus.title}
                </h3>
                <p className="mt-1 text-muted-foreground">{bonus.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
