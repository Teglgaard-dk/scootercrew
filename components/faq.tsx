"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Hvor hurtigt bliver min VPS opsat?",
    answer: "Din VPS er klar på under 60 sekunder efter betaling er gennemført. Du modtager login-oplysninger via email.",
  },
  {
    question: "Hvilke operativsystemer kan jeg vælge?",
    answer: "Vi tilbyder Ubuntu, Debian, AlmaLinux, Rocky Linux og CentOS. Du kan også uploade dit eget ISO-billede.",
  },
  {
    question: "Er DDoS beskyttelse inkluderet?",
    answer: "Ja, alle vores VPS planer inkluderer avanceret DDoS beskyttelse uden ekstra omkostninger.",
  },
  {
    question: "Kan jeg opgradere min plan senere?",
    answer: "Ja, du kan nemt opgradere din VPS plan når som helst. Kontakt os og vi hjælper dig med opgraderingen.",
  },
  {
    question: "Hvilken support tilbyder I?",
    answer: "Vi tilbyder support via email og Discord. Vores team hos AstralHosting er altid klar til at hjælpe dig.",
  },
  {
    question: "Hvor er jeres servere placeret?",
    answer: "Vores servere er placeret i europæiske datacentre med lav latency og høj tilgængelighed.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="border-t border-border bg-card/50 py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">Ofte Stillede Spørgsmål</h2>
          <p className="text-muted-foreground">
            Find svar på de mest almindelige spørgsmål om vores VPS hosting
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-border">
              <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
