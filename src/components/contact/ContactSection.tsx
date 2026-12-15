import AppointmentForm from "@/components/contact/AppointmentForm";
import ContactDetails from "@/components/shared/ContactDetails";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getServiceOptions } from "@/sanity/queries";

// Details on the left, appointment form on the right.
// `level` lets the Contact page use h1 and the home page use h2.
export default async function ContactSection({
  level = "h2",
}: {
  level?: "h1" | "h2";
}) {
  const serviceOptions = await getServiceOptions();

  return (
    <Section id="contact">
      <Container className="flex flex-col gap-10 md:flex-row md:gap-16">
        <div className="md:flex-1">
          <SectionHeading
            level={level}
            script="Contact"
            title="Come say Namaste"
            className="mb-6"
          />
          <ContactDetails />
        </div>

        <div className="relative rounded-[30px_30px_30px_80px] bg-cream px-6 pb-8 pt-8 md:flex-1 md:rounded-[40px_40px_40px_120px] md:px-10 md:pb-11 md:pt-11">
          <h3 className="mb-5 font-display text-[26px] font-semibold text-ink md:text-3xl">
            Request an appointment
          </h3>
          <AppointmentForm serviceOptions={serviceOptions} />
        </div>
      </Container>
    </Section>
  );
}
