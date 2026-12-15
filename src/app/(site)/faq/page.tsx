import type { Metadata } from "next";
import { getFaqs } from "@/sanity/queries";
import FaqList from "@/components/faq/FaqList";
import BookingBanner from "@/components/shared/BookingBanner";
import PageHero from "@/components/ui/PageHero";
import Wave from "@/components/ui/Wave";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about booking, cancellations, payments and more.",
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <>
      <PageHero
        script="Good to know"
        title="Questions, answered"
        intro="Can't find what you need? Call or message us and we will happily help."
      />
      <FaqList faqs={faqs}/>
      <Wave from="ivory" to="champagne" curve={2} />
      <BookingBanner />
    </>
  );
}
