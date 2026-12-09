import Link from "next/link";
import Logo from "@/components/layout/Logo";
import Wave from "@/components/ui/Wave";
import Container from "@/components/ui/Container";
import { nav, site } from "@/data/site";

export default function Footer() {
  return (
    <footer>
      <Wave from="ivory" to="ink" curve={3} />
      <div className="bg-ink pb-9 pt-5 text-on-dark md:pb-11 md:pt-7">
        <Container className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="text-gold-pale">
            <Logo size="footer" linked={false} />
            <p className="mt-3.5 font-display text-xl italic text-on-dark">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-2.5 text-on-dark no-underline hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="text-sm opacity-80">
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
