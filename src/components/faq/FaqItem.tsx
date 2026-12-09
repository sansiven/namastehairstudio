import type { Faq } from "@/data/faqs";

// One question that opens to show its answer. Uses the browser's built-in
// <details> element, so it needs no JavaScript.
export default function FaqItem({ faq }: { faq: Faq }) {
  return (
    <details className="group border-b border-sand-300 py-1 last:border-0">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-ink md:text-2xl [&::-webkit-details-marker]:hidden">
        {faq.question}
        <span
          aria-hidden="true"
          className="text-3xl font-normal text-gold-deep transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <p className="pb-4 pr-10">{faq.answer}</p>
    </details>
  );
}
