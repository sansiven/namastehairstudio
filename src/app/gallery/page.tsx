import type { Metadata } from "next";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import BookingBanner from "@/components/shared/BookingBanner";
import PageHero from "@/components/ui/PageHero";
import Wave from "@/components/ui/Wave";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Recent cuts, colour and skin work from the studio.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        script="Gallery"
        title="Recent work"
        intro={`Follow along on Instagram, Facebook and TikTok: ${site.socials}`}
      />
      <GalleryGrid />
      <Wave from="ivory" to="champagne" curve={1} />
      <BookingBanner />
    </>
  );
}
