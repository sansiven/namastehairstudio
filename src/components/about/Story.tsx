import Container from "@/components/ui/Container";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Story() {
  return (
    <Section tone="cream" className="pt-6 md:pt-10">
      <Container className="flex flex-col gap-9 md:flex-row md:items-center md:gap-16">
        <div className="flex justify-center md:flex-1">
          <PhotoSlot
            label="Studio photo"
            tone="deep"
            className="shape-arch aspect-[4/5] w-full max-w-80 md:max-w-[440px]"
          />
        </div>
        <div className="md:flex-1">
          <SectionHeading
            script="Our story"
            title="A pause in your day"
            className="mb-5"
          />
          <p className="mb-4">
            Namaste is how we greet you, and it sets the tone for everything we
            do. Our studio was built as a quiet pause in a busy day, where
            skilled hands and honest conversation turn into a look that feels
            like you.
          </p>
          <p>
            [YOUR STORY: when and why the studio opened, years of experience,
            training, and what makes the studio different.]
          </p>
        </div>
      </Container>
    </Section>
  );
}
