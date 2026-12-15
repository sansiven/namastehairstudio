import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import FlowingLines from "@/components/ui/FlowingLines";
import Wave from "@/components/ui/Wave";
import Reveal from "@/components/ui/Reveal";
import { getSiteSettings } from "@/sanity/queries";

// The gold call-to-action band, reused at the bottom of several pages.
// It brings its own wave back to the page colour, so pages only need to
// place a wave above it. The gradient runs top to bottom so its edges
// match the waves exactly.
export default function BookingBanner() {
  return (
    <>
      <BookingBannerBand />
      <Wave from="gold" to="ink" curve={2} />
    </>
  );
}

async function BookingBannerBand() {
  const { bookHref, callHref, phone } = await getSiteSettings();

  return (
    <section
      id="book"
      className="relative overflow-hidden bg-gradient-to-b from-champagne to-gold py-12 text-espresso md:py-20"
    >
      <FlowingLines className="inset-0 h-full w-full text-ivory" />
      <Container className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-8">
        <Reveal className="md:max-w-2xl">
          <h2 className="mb-3 font-display text-4xl font-semibold leading-[1.1] md:text-5xl">
            Ready for your Namaste moment?
          </h2>
          <p className="text-lg">
            Online booking is on its way. Until then, call or message us and we
            will find a time that suits you.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="flex flex-col gap-3 md:flex-row">
            <Button href={bookHref} look="dark">
              Request a time
            </Button>
            <Button href={callHref} look="outlineDark">
              Call {phone}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
