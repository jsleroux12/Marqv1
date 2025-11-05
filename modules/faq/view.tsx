import { FAQData } from "./schema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQView({ data }: { data: unknown }) {
  const faq = data as FAQData;

  return (
    <section className="section-spacing container-custom">
      {faq.heading && <h2 className="mb-12 text-center text-3xl font-bold">{faq.heading}</h2>}
      <div className="mx-auto max-w-3xl">
        <Accordion type="single" collapsible className="w-full">
          {faq.questions.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

