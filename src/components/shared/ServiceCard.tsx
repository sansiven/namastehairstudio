import type { Service } from "@/data/services";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="shape-card bg-sand px-7 pb-7 pt-8 md:px-9 md:pb-9 md:pt-10">
      <p className="mb-1 font-script text-4xl leading-none text-gold md:text-[44px]">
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
  );
}
