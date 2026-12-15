import Link from "next/link";
import Logo from "@/components/layout/Logo";
import MobileMenu from "@/components/layout/MobileMenu";
import Button from "@/components/ui/Button";
import { nav } from "@/data/site";
import { getSiteSettings } from "@/sanity/queries";

// Floats over the top of each page. Links inline on desktop,
// a Book button plus menu button on phones.
export default async function Header() {
  const { bookHref } = await getSiteSettings();

  return (
    <header className="absolute inset-x-0 top-0 z-30 text-gold-deep">
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-site items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-7"
      >
        <Logo />

        <ul className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="relative py-2.5 text-body no-underline transition-colors duration-300 hover:text-gold-deep after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-soft hover:after:scale-x-100 focus-visible:after:scale-x-100"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Button href={bookHref} size="small">
              Book now
            </Button>
          </li>
        </ul>

        <div className="flex items-center gap-2.5 md:hidden">
          <Button href={bookHref} size="small">
            Book
          </Button>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
