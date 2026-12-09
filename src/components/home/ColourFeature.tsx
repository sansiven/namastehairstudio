import Chip from "@/components/ui/Chip";
import Container from "@/components/ui/Container";
import FlowingLines from "@/components/ui/FlowingLines";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

const treatments = ["Highlights", "Balayage", "All-over colour", "Touch-ups"];

export default function ColourFeature() {
  return (
    <Section tone="ink" className="pt-4 md:pt-5">
      {/* At the bottom, so the lines never cross the text */}
      <FlowingLines className="inset-x-0 bottom-0 h-24 w-full text-gold md:h-32" />

      <Container className="relative flex flex-col gap-8 md:flex-row md:items-center md:gap-14">
        <div className="md:flex-1">
          <SectionHeading
            tone="dark"
            script="Colour"
            title="Soft, dimensional, effortlessly you"
            className="mb-5"
          />
          <p className="mb-7 max-w-md">
            Highlights, balayage and all-over colour, blended to move with your
            hair and grow out gracefully. Touch-ups keep it fresh between
            visits.
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {treatments.map((name) => (
              <li key={name}>
                <Chip look="outline">{name}</Chip>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center md:flex-1">
          <PhotoSlot
            label="Colour result photo"
            tone="dark"
            className="shape-leaf aspect-[5/4] w-full max-w-[480px]"
          />
        </div>
      </Container>
    </Section>
  );
}
