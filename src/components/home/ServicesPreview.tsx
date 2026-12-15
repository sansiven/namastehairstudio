import ServiceCard from "@/components/shared/ServiceCard";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getFeaturedServices } from "@/sanity/queries";

export default async function ServicesPreview() {
  const featuredServices = await getFeaturedServices();
  return (
    <Section className="pt-5 md:pt-8">
      <Container>
        <SectionHeading
          script="What we do"
          title="Services made around you"
          intro="From a simple trim to a full skin refresh, every service starts with listening."
          align="center"
          className="mb-10 md:mb-14"
        />

        {/* Six-column grid on large screens: the first three cards take
            2 columns each, the last two take 3, so the rows line up. */}
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {featuredServices.map((service, index) => (
            <li
              key={service.title}
              className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <ServiceCard service={service} delay={(index % 3) * 100} />
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <Button href="/services" look="outline">
            See all services and prices
          </Button>
        </div>
      </Container>
    </Section>
  );
}
