import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Coming Soon",
  description: `${site.name} will be online soon.`,
};

export default function ComingSoonPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-site flex-col items-center justify-center px-6 py-20 text-center">
      <Image
        src="/namaste-logo.jpeg"
        alt={`${site.name} logo`}
        width={160}
        height={160}
        className="mb-8 h-40 w-40 rounded-full object-cover"
        priority
      />
      <p className="font-script text-4xl text-gold-deep">Something lovely is coming</p>
      <h1 className="mt-2 font-display text-5xl font-semibold text-ink sm:text-6xl">
        We will be online soon
      </h1>
      <p className="mt-6 max-w-xl text-lg text-ink-soft">
        {site.name} is putting the finishing touches on our new website. Please
        check back shortly.
      </p>
      <p className="mt-4 font-display text-2xl text-gold-text">{site.tagline}</p>
    </section>
  );
}
