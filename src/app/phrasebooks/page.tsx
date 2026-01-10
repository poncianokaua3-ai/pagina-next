import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CookingPot, Bath, BedDouble, ToyBrick, Utensils, Heart } from "lucide-react";
import Link from "next/link";

const phrasebooks = [
  {
    icon: <CookingPot className="h-8 w-8 text-accent" />,
    title: "Na Cozinha",
    description: "Frases para a hora das refeições, pedir alimentos e ações na cozinha.",
    file: "/phrasebooks/cozinha.pdf"
  },
  {
    icon: <Bath className="h-8 w-8 text-accent" />,
    title: "No Banheiro",
    description: "Comandos e vocabulário para a rotina de banho e higiene.",
    file: "/phrasebooks/banheiro.pdf"
  },
  {
    icon: <BedDouble className="h-8 w-8 text-accent" />,
    title: "No Quarto",
    description: "Frases para a hora de dormir, acordar e arrumar os brinquedos.",
    file: "/phrasebooks/quarto.pdf"
  },
  {
    icon: <ToyBrick className="h-8 w-8 text-accent" />,
    title: "Na Brincadeira",
    description: "Expressões para usar durante as brincadeiras, incentivando a diversão em inglês.",
    file: "/phrasebooks/brincadeira.pdf"
  },
  {
    icon: <Utensils className="h-8 w-8 text-accent" />,
    title: "Rotina Diária",
    description: "Frases gerais para cumprimentos, despedidas e atividades do dia a dia.",
    file: "/phrasebooks/rotina.pdf"
  },
  {
    icon: <Heart className="h-8 w-8 text-accent" />,
    title: "Sentimentos e Elogios",
    description: "Como expressar carinho, elogiar e falar sobre sentimentos em inglês.",
    file: "/phrasebooks/sentimentos.pdf"
  },
];


export default function PhrasebooksPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary">Guias de Frases Práticas (PDFs)</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Acesse e baixe nossos guias com frases prontas, organizadas por ambientes e situações para facilitar a aplicação no dia a dia.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {phrasebooks.map((book) => (
          <Card key={book.title} className="flex flex-col">
            <CardHeader className="flex items-center text-center">
              {book.icon}
              <CardTitle className="mt-4 font-headline">{book.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription className="text-center">{book.description}</CardDescription>
            </CardContent>
            <div className="p-6 pt-0">
                <Button asChild className="w-full" variant="outline">
                    <Link href="#" download>Baixar PDF</Link>
                </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
