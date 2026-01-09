import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: "Eu preciso saber inglês para usar o método?",
    answer: "Não. O método foi criado exatamente para pais que não falam inglês. Todo o material é guiado, simples e pensado para você aplicar com segurança.",
  },
  {
    question: "Meu filho é muito novo para aprender inglês?",
    answer: "Não. Dos 4 aos 6 anos é justamente a fase em que a criança aprende melhor por repetição e contexto, sem pressão ou esforço consciente.",
  },
  {
    question: "Isso não vai confundir meu filho com dois idiomas?",
    answer: "Não. Crianças aprendem idiomas de forma natural quando o contato é leve e contextual. Aqui, o inglês entra como parte da rotina — não como obrigação.",
  },
  {
    question: "Quanto tempo por dia eu preciso dedicar?",
    answer: "Não existe “tempo extra”. O método se encaixa na rotina que você já vive, como banho, refeições e hora de dormir.",
  },
  {
    question: "O conteúdo é em vídeo ou em PDF?",
    answer: "O material é entregue em PDFs práticos, para facilitar o acesso, a consulta rápida e a aplicação no dia a dia.",
  },
  {
    question: "Meu filho vai aprender a falar inglês de verdade?",
    answer: "Seu filho começa reconhecendo palavras e formando frases simples, de forma natural. O foco é criar base, familiaridade e interesse — não fluência imediata.",
  },
   {
    question: "Em quanto tempo eu vejo resultados?",
    answer: "Muitos pais percebem sinais claros de progresso nas primeiras semanas, especialmente dentro do período inicial de 4 semanas.",
  },
  {
    question: "Como funciona a garantia?",
    answer: "Você tem 7 dias de garantia. Se achar que o método não faz sentido para sua família, é só pedir o reembolso dentro do prazo.",
  },
  {
    question: "Como recebo acesso ao material?",
    answer: "Após a compra, o acesso é imediato, com instruções claras para você começar no mesmo dia, se quiser.",
  },
];

export function Faq() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container max-w-4xl">
        <div className="text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
            Perguntas Frequentes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ainda tem dúvidas? Encontre aqui as respostas para as perguntas mais comuns.
          </p>
        </div>
        <div className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
