import { ShieldCheck } from 'lucide-react';

export function Guarantee() {
  return (
    <section className="py-20 sm:py-32 bg-card">
      <div className="container">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center text-center md:text-left gap-8">
          <div className="flex-shrink-0">
            <ShieldCheck className="h-24 w-24 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-headline font-bold text-foreground">
              Garantia de 7 Dias — Risco Zero
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Você tem 7 dias de garantia para acessar todo o material com calma. Se, por qualquer motivo, você sentir que este método não é para você ou para seu filho, é só pedir o reembolso dentro desse prazo. Sem burocracia, sem perguntas e sem pressão.
            </p>
            <p className="mt-4 font-semibold text-foreground">
              Ou funciona para sua família, ou seu dinheiro volta. Simples assim.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
