import type { Metadata } from "next";
import PriceList from "@/components/services/PriceList";
import BookingBanner from "@/components/shared/BookingBanner";
import PageHero from "@/components/ui/PageHero";
import Wave from "@/components/ui/Wave";

export const metadata: Metadata = {
  title: "Services",
  description: "Hair, colour, skin and brow services with prices.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        script="What we do"
        title="Services and prices"
        intro="From a simple trim to a full colour transformation, every service starts with listening."
      />
      <PriceList />
      <Wave from="ivory" to="champagne" curve={1} />
      <BookingBanner />
    </>
  );
}
