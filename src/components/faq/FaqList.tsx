import FaqItem from "@/components/faq/FaqItem";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { type Faq } from "@/data/faqs";

export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <Section className="pt-0 md:pt-0">
      <Container className="max-w-3xl">
        <div className="shape-card bg-sand px-6 py-4 md:px-10 md:py-6">
          {faqs.map((faq) => (
            <FaqItem key={faq.question} faq={faq} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
