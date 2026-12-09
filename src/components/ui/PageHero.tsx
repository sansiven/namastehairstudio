import Blob from "@/components/ui/Blob";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

// The opening band of every inner page (Services, About, ...).
// Top padding leaves room for the header that floats above it.

type Props = {
  script: string;
  title: string;
  intro: string;
};

export default function PageHero({ script, title, intro }: Props) {
  return (
    <section className="relative overflow-hidden bg-ivory pb-14 pt-32 md:pb-20 md:pt-44">
      <Blob className="-right-32 -top-24 h-96 w-96 md:h-[34rem] md:w-[34rem]" />
      <Container className="relative">
        <SectionHeading
          level="h1"
          script={script}
          title={title}
          intro={intro}
          align="center"
        />
      </Container>
    </section>
  );
}
