import Reveal from "@/components/ui/Reveal";
import type { Service } from "@/data/services";

type Props = {
  service: Service;
  /** Milliseconds to wait before appearing, to stagger a row of cards. */
  delay?: number;
};

export default function ServiceCard({ service, delay = 0 }: Props) {
  return (
    <Reveal delay={delay}>
      <article className="group shape-card bg-sand px-7 pb-7 pt-8 transition-all duration-500 ease-soft hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/20 md:px-9 md:pb-9 md:pt-10">
        <p className="mb-1 font-script text-4xl leading-none text-gold transition-colors duration-500 group-hover:text-gold-deep md:text-[44px]">
          {service.number}
        </p>
        <h3 className="mb-2 font-display text-[26px] font-semibold leading-tight text-ink md:text-3xl">
          {service.title}
        </h3>
        <p className="mb-4">{service.description}</p>
        <p className="text-sm font-medium tracking-wide text-gold-text">
          {service.price}
        </p>
      </article>
    </Reveal>
  );
}
