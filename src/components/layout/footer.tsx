import { BookHeart } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const content = `Este produto é destinado a pais e responsáveis que desejam introduzir o inglês na rotina de crianças de 4 a 6 anos de forma leve, prática e sem pressão. Os resultados podem variar de acordo com a aplicação do método e o envolvimento da família.

Aviso Legal: Todos os direitos sobre a obra “Inglês Sem Saber Inglês” são reservados ao Inglês Sem Saber Inglês, nos termos da Lei nº 9.610/98 (Lei de Direitos Autorais). A reprodução não autorizada desta publicação, no todo ou em parte, por quaisquer meios, constitui violação dos direitos autorais (Art. 184 do Código Penal e Lei 9.610/98), sujeitando os infratores às sanções civis e criminais previstas na legislação aplicável.`;

  return (
    <footer className="bg-card py-12">
      <div className="container text-center text-sm text-muted-foreground">
        <div className="flex justify-center items-center gap-2 mb-4">
          <BookHeart className="h-5 w-5 text-primary" />
          <Link href="/">
            <span className="font-bold font-headline">LinguaCasa</span>
          </Link>
        </div>
        <p className="whitespace-pre-line max-w-4xl mx-auto">{content}</p>
        <p className="mt-8">© {new Date().getFullYear()} LinguaCasa. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
