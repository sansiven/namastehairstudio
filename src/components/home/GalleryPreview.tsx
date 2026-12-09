import GalleryTile from "@/components/shared/GalleryTile";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { galleryPreview } from "@/data/gallery";
import { site } from "@/data/site";

export default function GalleryPreview() {
  return (
    <Section className="pt-4 md:pt-5">
      <Container>
        <SectionHeading
          script="Gallery"
          title="Recent work"
          align="center"
          className="mb-8 md:mb-12"
        />

        <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-6">
          {galleryPreview.map((item, index) => (
            <li key={item.label}>
              <GalleryTile item={item} position={index} />
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-sm text-gold-text">
          Follow along on Instagram, Facebook and TikTok: {site.socials}
        </p>
        <div className="mt-6 text-center">
          <Button href="/gallery" look="outline">
            See the full gallery
          </Button>
        </div>
      </Container>
    </Section>
  );
}
