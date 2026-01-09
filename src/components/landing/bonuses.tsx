import { Gift, FileText, Smile, Clock, AlertTriangle, CheckSquare } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const bonuses = [
  {
    icon: <FileText className="h-6 w-6 text-accent" />,
    title: 'Frases Prontas para Pais que Não Falam Inglês',
    description: 'Um guia com frases simples para usar no dia a dia, sem precisar montar frases ou ter medo de falar errado.',
  },
  {
    icon: <Smile className="h-6 w-6 text-accent" />,
    title: 'Como Motivar a Criança Sem Forçar',
    description: 'Um mini guia para manter o interesse da criança sem cobrança, pressão ou transformar o aprendizado em obrigação.',
  },
  {
    icon: <Clock className="h-6 w-6 text-accent" />,
    title: 'Rotina Pronta para Pais Sem Tempo',
    description: 'Sugestões simples para encaixar o inglês mesmo nos dias corridos, quando a rotina sai do controle.',
  },
  {
    icon: <AlertTriangle className="h-6 w-6 text-accent" />,
    title: 'Erros Comuns que Fazem a Criança Rejeitar o Inglês',
    description: 'Um guia direto sobre o que não fazer, mesmo com boa intenção, para evitar que a criança crie rejeição ao idioma.',
  },
  {
    icon: <CheckSquare className="h-6 w-6 text-accent" />,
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
          <p className="mt-4 text-lg text-muted-foreground">
            Ferramentas extras para garantir que sua jornada seja ainda mais simples e segura.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {bonuses.map((bonus, index) => (
            <div key={index} className="flex gap-6 items-start">
              <div className="flex-shrink-0 p-3 bg-accent/10 rounded-full">
                {bonus.icon}
              </div>
              <div>
                <h3 className="text-lg font-headline font-semibold text-foreground">{bonus.title}</h3>
                <p className="mt-1 text-muted-foreground">{bonus.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
            <p className="text-xl font-semibold text-foreground/90 bg-primary/10 p-4 rounded-lg inline-block">
            Finalmente, algo feito para alguém como eu.
            </p>
        </div>
      </div>
    </section>
  );
}
