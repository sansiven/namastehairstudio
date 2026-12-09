import PriceRow from "@/components/services/PriceRow";
import type { ServiceGroup } from "@/data/services";

// A titled card holding one category of the price list, e.g. "Colour".
export default function PriceGroup({ group }: { group: ServiceGroup }) {
  return (
    <section className="shape-card bg-sand px-7 pb-6 pt-8 md:px-10 md:pt-10">
      <h2 className="font-display text-3xl font-semibold text-ink">
        {group.title}
      </h2>
      <p className="mb-2 mt-1 text-gold-text">{group.intro}</p>
      <ul>
        {group.items.map((item) => (
          <PriceRow key={item.name} item={item} />
        ))}
      </ul>
    </section>
  );
}
