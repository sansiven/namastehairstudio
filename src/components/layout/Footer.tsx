import Link from "next/link";
import Logo from "@/components/layout/Logo";
import Container from "@/components/ui/Container";
import { nav, site } from "@/data/site";
import { getSiteSettings } from "@/sanity/queries";

export default async function Footer() {
  const { address, phone, callHref, openingHours } = await getSiteSettings();

  return (
    <footer className="bg-ink pb-9 pt-5 text-on-dark md:pb-11 md:pt-7">
      <Container className="grid gap-10 md:grid-cols-3 md:gap-12">
        <div className="text-gold-pale">
          <Logo size="footer" linked={false} />
          <p className="mt-3.5 font-display text-xl italic text-on-dark">
            {site.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-2 text-on-dark no-underline hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 font-display text-2xl text-gold-pale">
            Visit us
          </h2>
          <p>{address}</p>
          <p className="mb-4">
            <a
              href={callHref}
              className="text-on-dark no-underline hover:text-white"
            >
              {phone}
            </a>
          </p>
          <ul className="text-sm opacity-90">
            {openingHours.map((row) => (
              <li key={row.days}>
                {row.days}: {row.time}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="mt-10 border-t border-white/10 pt-6">
        <p className="text-sm opacity-80">
          © {site.copyrightYear} {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
