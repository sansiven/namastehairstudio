import type { ReactNode } from "react";

const tones = {
  ivory: "bg-ivory",
  cream: "bg-cream",
  ink: "relative overflow-hidden bg-ink text-on-dark",
};

type Props = {
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
  children: ReactNode;
};

// A full-width band of the page with a background colour and even spacing.
export default function Section({
  tone = "ivory",
  id,
  className = "",
  children,
}: Props) {
  return (
    <section id={id} className={`${tones[tone]} py-14 md:py-20 ${className}`}>
      {children}
    </section>
  );
}
