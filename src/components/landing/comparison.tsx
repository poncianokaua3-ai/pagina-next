import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X } from "lucide-react";

const comparisonData = [
  { feature: "Custo", linguacasa: "Acessível", school: "Alto", tutor: "Muito Alto" },
  { feature: "Tempo", linguacasa: "Na sua rotina", school: "Horários fixos", tutor: "Horários fixos" },
  { feature: "Pressão na Criança", linguacasa: "Zero", school: "Alta", tutor: "Média" },
  { feature: "Pais Sabem Inglês?", linguacasa: "Não precisa", school: "Recomendado", tutor: "Recomendado" },
  { feature: "Tipo de Aprendizado", linguacasa: "Natural e divertido", school: "Estruturado", tutor: "Estruturado" },
  { feature: "Ambiente", linguacasa: "Conforto de casa", school: "Sala de aula", tutor: "Em casa" },
];

export function Comparison() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
            Por que este método é diferente de tudo?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Veja como o LinguaCasa se compara às soluções tradicionais e entenda por que ele funciona para famílias como a sua.
          </p>
        </div>
        <div className="mt-16">
          <div className="rounded-xl border bg-card/50 shadow-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[200px] text-base">Característica</TableHead>
                  <TableHead className="text-center bg-primary/10 text-primary text-base">LinguaCasa</TableHead>
                  <TableHead className="text-center text-base">Escola de Inglês</TableHead>
                  <TableHead className="text-center text-base">Professor Particular</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonData.map((row) => (
                  <TableRow key={row.feature}>
                    <TableCell className="font-medium">{row.feature}</TableCell>
                    <TableCell className="text-center bg-primary/5 font-semibold text-primary">{row.linguacasa}</TableCell>
                    <TableCell className="text-center text-muted-foreground">{row.school}</TableCell>
                    <TableCell className="text-center text-muted-foreground">{row.tutor}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </section>
  );
}
