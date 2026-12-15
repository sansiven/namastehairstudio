import type { Metadata } from "next";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import BookingBanner from "@/components/shared/BookingBanner";
import PageHero from "@/components/ui/PageHero";
import Wave from "@/components/ui/Wave";
import { site } from "@/data/site";
import { getGalleryItems, getSiteSettings } from "@/sanity/queries";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Recent cuts and skin work from the studio.",
};

export default async function GalleryPage() {
  const [items, { socials }] = await Promise.all([
    getGalleryItems(),
    getSiteSettings(),
  ]);

  return (
    <>
      <PageHero
        script="Gallery"
        title="Recent work"
        intro={`Follow along on Instagram, Facebook and TikTok: ${socials}`}
      />
      <GalleryGrid items={items} />
      <Wave from="ivory" to="champagne" curve={1} />
      <BookingBanner />
    </>
  );
}
