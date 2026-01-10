import { PronunciationToolClient } from "@/components/pronunciation-tool-client";

export default function PronunciationToolPage() {
  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary">Ferramenta de Pronúncia IA</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Tem dúvida em como se pronuncia uma frase? Escreva em inglês abaixo e ouça a pronúncia correta gerada por inteligência artificial.
        </p>
      </div>
      <PronunciationToolClient />
    </div>
  );
}
