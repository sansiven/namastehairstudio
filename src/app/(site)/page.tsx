import AboutIntro from "@/components/home/AboutIntro";
import GalleryPreview from "@/components/home/GalleryPreview";
import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import BookingBanner from "@/components/shared/BookingBanner";
import Wave from "@/components/ui/Wave";
import { site } from "@/data/site";

// Search engines read this to understand the business.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  image: `${site.url}/namaste-logo.jpeg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1471 Leestown Rd",
    addressLocality: "Lexington",
    addressRegion: "KY",
    postalCode: "40511",
    addressCountry: "US",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <Hero />
      <Wave from="ivory" to="cream" curve={1} />
      <AboutIntro />
      <Wave from="cream" to="ivory" curve={2} />
      <ServicesPreview />
      <GalleryPreview />
      <Wave from="ivory" to="champagne" curve={1} />
      <BookingBanner />
    </>
  );
}
