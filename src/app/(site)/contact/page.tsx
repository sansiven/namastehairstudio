import type { Metadata } from "next";
import ContactSection from "@/components/contact/ContactSection";
import Wave from "@/components/ui/Wave";

export const metadata: Metadata = {
  title: "Contact",
  description: "Find the studio, see opening hours and request an appointment.",
};

export default function ContactPage() {
  return (
    <>
      <div className="pt-24 md:pt-32">
        <ContactSection level="h1" />
      </div>
      <Wave from="ivory" to="ink" curve={3} />
    </>
  );
}
