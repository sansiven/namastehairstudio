import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import Container from "@/components/ui/Container";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

const highlights = [
  "Personal consultation",
  "Fair, honest prices",
  "Everyone welcome",
];

export default function AboutIntro() {
  return (
    <Section tone="cream" className="pt-6 md:pt-10">
      <Container className="flex flex-col gap-9 md:flex-row md:items-center md:gap-16">
        <div className="flex justify-center md:flex-1">
          <PhotoSlot
            label="Studio or stylist photo"
            tone="deep"
            className="shape-arch aspect-[4/5] w-full max-w-80 md:max-w-[440px]"
          />
        </div>

        <div className="md:flex-1">
          <SectionHeading
            script="The light in me honours the light in you"
            title="Beauty, with a little more calm"
            className="mb-5"
          />
          <p className="mb-4">
            Namaste is how we greet you, and it sets the tone for everything we
            do. Our studio is a quiet pause in your day, where skilled hands and
            honest conversation turn into a look that feels like you.
          </p>
          <p className="mb-6">
            Our stylists are trained in cosmetology and bring two years of
            hands-on experience. We keep our prices low and competitive, and our
            service warm, because everyone is welcome here, equally.
          </p>
          <ul className="mb-8 flex flex-wrap gap-2.5">
            {highlights.map((text) => (
              <li key={text}>
                <Chip>{text}</Chip>
              </li>
            ))}
          </ul>
          <Button href="/about" look="outline">
            More about us
          </Button>
        </div>
      </Container>
    </Section>
  );
}
