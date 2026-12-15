import PriceGroup from "@/components/services/PriceGroup";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { getServiceGroups } from "@/sanity/queries";

export default async function PriceList() {
  const serviceGroups = await getServiceGroups();

  return (
    <Section className="pt-0 md:pt-0">
      <Container className="grid gap-6 md:grid-cols-2 md:gap-8">
        {serviceGroups.map((group) => (
          <PriceGroup key={group.title} group={group} />
        ))}
      </Container>
      <Container>
        <p className="mt-8 text-center text-sm text-gold-text">
          Prices are a guide. We will confirm the exact price during your
          consultation.
        </p>
      </Container>
    </Section>
  );
}
