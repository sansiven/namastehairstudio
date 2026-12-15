import Image from "next/image";
import Blob from "@/components/ui/Blob";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import FlowingLines from "@/components/ui/FlowingLines";
import Swoosh from "@/components/ui/Swoosh";
import { getSiteSettings } from "@/sanity/queries";

export default async function Hero() {
  const { bookHref } = await getSiteSettings();

  return (
    <section className="relative overflow-hidden bg-ivory pb-24 pt-28 md:pb-36 md:pt-36">
      <Blob className="-right-36 -top-24 h-[460px] w-[460px] md:-right-32 md:-top-28 md:h-[780px] md:w-[780px]" />
      <FlowingLines className="inset-x-0 bottom-5 h-52 w-full text-gold-soft md:bottom-10 md:h-64" />

      <Container className="relative flex flex-col gap-11 md:flex-row md:items-center md:gap-14">
        <div className="md:flex-1">
          <p className="mb-4 text-xs uppercase tracking-[0.26em] text-gold-text md:text-sm">
            Hair · Colour · Skin · Calm
          </p>

          <h1 className="font-display text-[52px] font-medium leading-none text-ink md:text-[76px]">
            Look good.
            <br />
            Feel{" "}
            <span className="font-script text-[68px] font-normal text-gold-deep md:text-[96px]">
              great.
            </span>
          </h1>

          <Swoosh className="mb-5 mt-3 h-5 w-56 text-gold md:h-6 md:w-72" />

          <p className="mb-8 max-w-md text-[17px] md:text-[19px]">
            A warm, unhurried studio where every visit begins with a Namaste and
            ends with you glowing. Thoughtful cuts, soft colour and skin care,
            made around you.
          </p>

          <div className="flex flex-col gap-3 md:flex-row">
            <Button href={bookHref}>Book your visit</Button>
            <Button href="/services" look="outline">
              Explore services
            </Button>
          </div>
        </div>

        <div className="flex justify-center md:flex-1">
          <div className="relative w-full max-w-[540px]">
            {/* Offset outline behind the logo */}
            <div
              aria-hidden="true"
              className="shape-leaf absolute inset-[14px_-10px_-14px_10px] border-2 border-gold-soft opacity-70 md:inset-[22px_-22px_-22px_22px]"
            />
            <Image
              src="/namaste-logo.jpeg"
              alt="Namaste Hair Studio logo: gold praying hands above the words Namaste Hair Studio, Look Good Feel Great"
              width={1403}
              height={1121}
              priority
              sizes="(min-width: 768px) 540px, 90vw"
              className="shape-leaf relative block h-auto w-full shadow-2xl"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
