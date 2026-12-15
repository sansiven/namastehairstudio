import type { Metadata } from "next";
import Story from "@/components/about/Story";
import Team from "@/components/about/Team";
import Values from "@/components/about/Values";
import BookingBanner from "@/components/shared/BookingBanner";
import PageHero from "@/components/ui/PageHero";
import Wave from "@/components/ui/Wave";

export const metadata: Metadata = {
  title: "About",
  description: "Our story, our values and the stylists behind the studio.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        script="About us"
        title="Beauty, with a little more calm"
        intro="The light in me honours the light in you."
      />
      <Story />
      <Wave from="cream" to="ivory" curve={2} />
      <Values />
      <Wave from="ivory" to="cream" curve={3} />
      <Team />
      <Wave from="cream" to="champagne" curve={4} />
      <BookingBanner />
    </>
  );
}
