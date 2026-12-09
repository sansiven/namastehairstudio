import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { values } from "@/data/team";

export default function Values() {
  return (
    <Section>
      <Container>
        <SectionHeading
          script="How we work"
          title="What you can expect"
          align="center"
          className="mb-10 md:mb-14"
        />
        <ul className="grid gap-5 md:grid-cols-3 md:gap-8">
          {values.map((value) => (
            <li key={value.title} className="shape-card bg-sand px-7 pb-8 pt-8">
              <h3 className="mb-2 font-display text-2xl font-semibold text-ink md:text-3xl">
                {value.title}
              </h3>
              <p>{value.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
