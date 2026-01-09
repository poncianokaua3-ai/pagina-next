import { Card, CardContent } from "@/components/ui/card";
import { UserCheck } from "lucide-react";

const idealPoints = [
  {
    title: "Ensinar inglês mesmo sem saber inglês",
    description: "Você não precisa dominar o idioma, nem estudar antes. O método já guia tudo de forma simples e segura.",
  },
  {
    title: "Começar cedo, sem pressão e sem trauma",
    description: "Dos 4 aos 6 anos, a criança aprende melhor quando o idioma entra como parte da rotina — não como obrigação.",
  },
  {
    title: "Parar de adiar por medo de ensinar errado",
    description: "Aqui você sabe exatamente o que fazer, sem improviso, sem achismo e sem culpa.",
  },
  {
    title: "Aproveitar a rotina da casa para ensinar",
    description: "Nada de criar tempo extra. O inglês entra nos momentos que já existem: banho, comida, sono, brincadeira.",
  },
  {
    title: "Ver seu filho aprender de forma leve e divertida",
    description: "Sem forçar, sem corrigir o tempo todo. A criança aprende brincando, ouvindo e repetindo naturalmente.",
  },
  {
    title: "Sentir que agora você está fazendo a coisa certa",
    description: "A sensação de alívio de quem finalmente começou do jeito certo — e vê resultado.",
  },
];

export function IdealFor() {
  return (
    <section className="py-20 sm:py-32 bg-card">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
            Este método foi feito para você
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Se você se identifica com um ou mais destes pontos, o LinguaCasa é a solução que você procurava.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {idealPoints.map((point, index) => (
            <Card key={index} className="bg-background transition-transform hover:scale-105">
              <CardContent className="p-6">
                <UserCheck className="h-7 w-7 text-accent mb-4" />
                <h3 className="font-semibold font-headline text-lg text-foreground">{point.title}</h3>
                <p className="mt-2 text-muted-foreground">{point.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
