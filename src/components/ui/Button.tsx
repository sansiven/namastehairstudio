import Link from "next/link";
import type { ReactNode } from "react";

const looks = {
  primary: "border-transparent bg-gold-deep text-ivory hover:bg-ink",
  outline: "border-gold text-ink hover:bg-cream",
  dark: "border-transparent bg-espresso text-ivory hover:bg-black",
  outlineDark: "border-espresso text-espresso hover:bg-espresso/10",
};

const sizes = {
  regular: "min-h-[52px] px-8",
  small: "min-h-11 px-5 text-[15px] md:px-6",
};

type Props = {
  href: string;
  children: ReactNode;
  look?: keyof typeof looks;
  size?: keyof typeof sizes;
  className?: string;
};

// A pill-shaped link. Addresses starting with http open in a new tab.
export default function Button({
  href,
  children,
  look = "primary",
  size = "regular",
  className = "",
}: Props) {
  const classes = [
    "inline-flex items-center justify-center rounded-full border-2",
    "font-medium no-underline transition-all duration-300 ease-soft",
    "hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gold/30",
    "active:translate-y-0 active:scale-[0.98]",
    looks[look],
    sizes[size],
    className,
  ].join(" ");

  const isExternal = href.startsWith("http");
  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
